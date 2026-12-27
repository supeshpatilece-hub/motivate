import { useEffect, useRef, useState } from "react";

type Slide = {
  eyebrow: string;
  title: React.ReactNode;
  body?: React.ReactNode;
  accent: string;
  visual: "orbit" | "split" | "steps" | "quote" | "grid" | "formula" | "list" | "final";
};

const slides: Slide[] = [
  {
    eyebrow: "A short case for doing work that matters",
    title: (
      <>
        DON’T BE
        <br />
        <span className="outline-text">MEDIOCRE.</span>
      </>
    ),
    body: "Not because you need to be perfect. Because you’re capable of being intentional.",
    accent: "#ff5c35",
    visual: "orbit",
  },
  {
    eyebrow: "01 — The quiet trap",
    title: (
      <>
        MEDIOCRE ISN’T
        <br />
        <span className="accent-text">BAD.</span> IT’S DEFAULT.
      </>
    ),
    body: "It’s what happens when we stop choosing: the safe idea, the easy answer, the almost-finished work.",
    accent: "#f6c945",
    visual: "split",
  },
  {
    eyebrow: "02 — The difference",
    title: (
      <>
        TALENT STARTS.
        <br />
        <span className="accent-text">STANDARDS</span> FINISH.
      </>
    ),
    body: "Excellence is rarely one giant leap. It’s a series of small decisions made when nobody is watching.",
    accent: "#8bd6c8",
    visual: "steps",
  },
  {
    eyebrow: "03 — A better question",
    title: (
      <>
        “IS THIS MY
        <br />
        <span className="outline-text">BEST NEXT MOVE?”</span>
      </>
    ),
    body: "You don’t need the whole map. You only need the courage to improve the next decision.",
    accent: "#ff7a59",
    visual: "quote",
  },
  {
    eyebrow: "04 — Raise the floor",
    title: (
      <>
        BUILD SYSTEMS,
        <br />
        NOT <span className="accent-text">MOODS.</span>
      </>
    ),
    body: "Motivation is a visitor. A system is a roommate.",
    accent: "#bca7ff",
    visual: "grid",
  },
  {
    eyebrow: "05 — The formula",
    title: (
      <>
        SMALL GAINS.
        <br />
        <span className="accent-text">COMPOUNDED.</span>
      </>
    ),
    body: "One percent better feels invisible today. Repeated, it becomes impossible to ignore.",
    accent: "#f6c945",
    visual: "formula",
  },
  {
    eyebrow: "06 — Make it real",
    title: (
      <>
        THREE WAYS TO
        <br />
        <span className="outline-text">START TODAY.</span>
      </>
    ),
    body: (
      <ol className="action-list">
        <li><span>01</span>Finish one thing before starting another.</li>
        <li><span>02</span>Ask for feedback before you feel ready.</li>
        <li><span>03</span>Add one more thoughtful detail.</li>
      </ol>
    ),
    accent: "#8bd6c8",
    visual: "list",
  },
  {
    eyebrow: "Your move",
    title: (
      <>
        DON’T CHASE
        <br />
        PERFECT. CHOOSE
        <br />
        <span className="accent-text">BETTER.</span>
      </>
    ),
    body: "Mediocrity is a habit. So is excellence. Which one are you practicing?",
    accent: "#ff5c35",
    visual: "final",
  },
];

function ArrowIcon({ direction }: { direction: "left" | "right" }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d={direction === "left" ? "M19 12H5m6-6-6 6 6 6" : "M5 12h14m-6-6 6 6-6 6"} />
    </svg>
  );
}

function FullscreenIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M8 3H3v5M16 3h5v5M8 21H3v-5m13 5h5v-5" />
    </svg>
  );
}

function SlideVisual({ type }: { type: Slide["visual"] }) {
  if (type === "orbit") {
    return <div className="orbit"><div className="orbit-plane orbit-plane-one" /><div className="orbit-plane orbit-plane-two" /><div className="orbit-dot" /><div className="orbit-core" /><span>BE<br />INTENTIONAL</span></div>;
  }
  if (type === "split") {
    return <div className="split-scene"><div className="split-shadow" /><div className="split-visual"><div>COMFORT</div><span>OR</span><div>GROWTH</div></div></div>;
  }
  if (type === "steps") {
    return <div className="steps">{["SHOW UP", "DO THE WORK", "CARE MORE"].map((item, i) => <div key={item}><b>0{i + 1}</b>{item}</div>)}</div>;
  }
  if (type === "quote") {
    return <div className="question-scene"><div className="question-ring" /><div className="quote-mark">?</div></div>;
  }
  if (type === "grid") {
    return <div className="grid-scene"><div className="grid-floor" /><div className="habit-grid">{Array.from({ length: 25 }, (_, i) => <i className={i < 18 ? "filled" : ""} key={i} />)}</div></div>;
  }
  if (type === "formula") {
    return <div className="formula-scene"><div className="formula-ghost">1%</div><div className="formula"><span>1.01</span><sup>365</sup><strong>= 37.8</strong><small>CONSISTENCY CREATES DISTANCE</small></div></div>;
  }
  if (type === "list") {
    return <div className="target"><i /><i /><i /><span>START</span></div>;
  }
  return <div className="final-ring"><span>BETTER<br />BEGINS<br />NOW</span></div>;
}

function ParticleField() {
  const particles = Array.from({ length: 34 }, (_, index) => {
    const x = (index * 47 + 13) % 100;
    const y = (index * 29 + 7) % 100;
    const size = 1 + (index % 4);
    const depth = 0.25 + (index % 5) * 0.15;
    return (
      <i
        key={index}
        style={{
          "--x": `${x}%`,
          "--y": `${y}%`,
          "--size": `${size}px`,
          "--depth": depth,
          "--delay": `${-(index % 12)}s`,
        } as React.CSSProperties}
      />
    );
  });
  return <div className="particles" aria-hidden="true">{particles}</div>;
}

export default function App() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState<"next" | "prev">("next");
  const deckRef = useRef<HTMLElement>(null);

  const move = (next: number) => {
    const bounded = Math.max(0, Math.min(slides.length - 1, next));
    if (bounded === current) return;
    setDirection(bounded > current ? "next" : "prev");
    setCurrent(bounded);
  };

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (["ArrowRight", "ArrowDown", " ", "PageDown"].includes(event.key)) {
        event.preventDefault();
        move(current + 1);
      }
      if (["ArrowLeft", "ArrowUp", "PageUp"].includes(event.key)) {
        event.preventDefault();
        move(current - 1);
      }
      if (event.key === "Home") move(0);
      if (event.key === "End") move(slides.length - 1);
      if (event.key.toLowerCase() === "f") toggleFullscreen();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [current]);

  const slide = slides[current];

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen();
    else document.exitFullscreen();
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    const x = event.clientX / window.innerWidth - 0.5;
    const y = event.clientY / window.innerHeight - 0.5;
    deckRef.current?.style.setProperty("--mx", x.toFixed(3));
    deckRef.current?.style.setProperty("--my", y.toFixed(3));
    deckRef.current?.style.setProperty("--cursor-x", `${event.clientX}px`);
    deckRef.current?.style.setProperty("--cursor-y", `${event.clientY}px`);
  };

  const resetPointer = () => {
    deckRef.current?.style.setProperty("--mx", "0");
    deckRef.current?.style.setProperty("--my", "0");
  };

  return (
    <main
      ref={deckRef}
      className="deck"
      style={{ "--accent": slide.accent } as React.CSSProperties}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
    >
      <div className="noise" />
      <div className="cursor-light" />
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <div className="perspective-grid" />
      <ParticleField />
      <header className="topbar">
        <div className="brand"><i />DON’T BE MEDIOCRE</div>
        <div className="top-actions">
          <span>PRESS F TO PRESENT</span>
          <button className="icon-button" onClick={toggleFullscreen} aria-label="Toggle fullscreen"><FullscreenIcon /></button>
        </div>
      </header>

      <section className={`slide slide-${direction}`} key={current}>
        <div className="copy">
          <p className="eyebrow"><span>{String(current + 1).padStart(2, "0")}</span>{slide.eyebrow}</p>
          <h1>{slide.title}</h1>
          <div className="body-copy">{slide.body}</div>
        </div>
        <div className={`visual-wrap visual-${slide.visual}`} aria-hidden="true"><SlideVisual type={slide.visual} /></div>
      </section>

      <nav className="slide-dots" aria-label="Slides">
        {slides.map((item, index) => (
          <button
            key={index}
            className={index === current ? "active" : ""}
            onClick={() => move(index)}
            aria-label={`Go to slide ${index + 1}: ${item.eyebrow}`}
          >
            <i />
            <span>{String(index + 1).padStart(2, "0")}</span>
          </button>
        ))}
      </nav>

      <footer className="controls">
        <div className="progress">
          <span>{String(current + 1).padStart(2, "0")}</span>
          <div><i style={{ width: `${((current + 1) / slides.length) * 100}%` }} /></div>
          <span>{String(slides.length).padStart(2, "0")}</span>
        </div>
        <div className="nav-buttons">
          <button onClick={() => move(current - 1)} disabled={current === 0} aria-label="Previous slide"><ArrowIcon direction="left" /></button>
          <button onClick={() => move(current + 1)} disabled={current === slides.length - 1} aria-label="Next slide"><ArrowIcon direction="right" /></button>
        </div>
      </footer>
    </main>
  );
}
