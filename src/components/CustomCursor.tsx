import { useEffect, useState, useRef } from "react";

const CustomCursor = () => {
  const [isHovering, setIsHovering] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const cursorRef = useRef<HTMLDivElement>(null);
  const visibleRef = useRef(false);
  const hoveringRef = useRef(false);

  useEffect(() => {
    const checkMobile = () =>
      setIsMobile(window.innerWidth < 768 || "ontouchstart" in window);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    if (isMobile) return;

    const move = (e: MouseEvent) => {
      const el = cursorRef.current;
      if (!el) return;
      el.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      if (!visibleRef.current) {
        visibleRef.current = true;
        el.style.opacity = "1";
      }
    };

    const handleOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const hovering = Boolean(
        target?.closest("a, button, [role='button'], input, textarea, [data-hoverable]")
      );
      if (hovering !== hoveringRef.current) {
        hoveringRef.current = hovering;
        setIsHovering(hovering);
      }
    };

    const handleLeave = () => {
      visibleRef.current = false;
      if (cursorRef.current) {
        cursorRef.current.style.opacity = "0";
      }
    };

    window.addEventListener("mousemove", move, { passive: true });
    window.addEventListener("mouseover", handleOver, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", handleOver);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [isMobile]);

  if (isMobile) return null;

  return (
    <div
      ref={cursorRef}
      className="fixed top-0 left-0 pointer-events-none z-[9999] will-change-transform"
      style={{ opacity: 0, transform: "translate3d(-100px, -100px, 0)" }}
    >
      <svg
        width="24"
        height="28"
        viewBox="0 0 24 28"
        fill="none"
        className={`transition-transform duration-150 ${isHovering ? "scale-125" : "scale-100"}`}
        style={{
          filter: isHovering ? "drop-shadow(0 0 8px hsl(25, 95%, 53%))" : "none",
        }}
      >
        <path
          d="M2 2L22 14L12 16L8 26L2 2Z"
          fill="hsl(25, 95%, 53%)"
          stroke="hsl(25, 95%, 40%)"
          strokeWidth="1.5"
        />
      </svg>
    </div>
  );
};

export default CustomCursor;
