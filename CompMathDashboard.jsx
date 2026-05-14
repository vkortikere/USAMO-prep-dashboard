import { useState, useEffect, useRef } from "react";

// ── DATA ────────────────────────────────────────────────────────────────────

const TOPICS = {
  algebra: {
    label: "Algebra",
    icon: "∑",
    color: "#4f46e5",
    bg: "#eef2ff",
    border: "#c7d2fe",
    progress: 62,
    concepts: [
      {
        id: "vieta",
        title: "Vieta's Formulas",
        level: "AMC 10/12",
        body: `For a polynomial xⁿ + a₁xⁿ⁻¹ + … + aₙ with roots r₁, r₂, …, rₙ:

• Sum of roots: r₁ + r₂ + … + rₙ = −a₁
• Sum of products of pairs: Σᵢ<ⱼ rᵢrⱼ = a₂
• Product of all roots: r₁r₂⋯rₙ = (−1)ⁿaₙ

Key insight: relates coefficients directly to symmetric functions of roots — no factoring needed.`,
        check: {
          q: "If x² − 5x + 6 = 0, what is the sum of the squares of the roots?",
          a: "13",
          hint: "Use (r₁+r₂)² − 2r₁r₂"
        }
      },
      {
        id: "am-gm",
        title: "AM-GM Inequality",
        level: "AMC 8/10",
        body: `For non-negative reals a₁, a₂, …, aₙ:

(a₁ + a₂ + … + aₙ)/n ≥ ⁿ√(a₁a₂⋯aₙ)

Equality holds iff a₁ = a₂ = … = aₙ.

Power tip: to find maximum products under sum constraints, or minimum sums under product constraints, set all terms equal.`,
        check: {
          q: "Find the minimum value of x + 9/x for x > 0.",
          a: "6",
          hint: "AM-GM: x + 9/x ≥ 2√(x·9/x) = 2·3 = 6"
        }
      },
      {
        id: "sophie-germain",
        title: "Sophie Germain Identity",
        level: "AMC 10/12",
        body: `a⁴ + 4b⁴ = (a² + 2b² + 2ab)(a² + 2b² − 2ab)

Derived from: a⁴ + 4b⁴ = (a² + 2b²)² − (2ab)²

Usage: factor expressions of the form n⁴ + 4 or recognize hidden instances in number theory problems.`,
        check: {
          q: "Factor 4⁴ + 4·3⁴ using Sophie Germain.",
          a: "340 = (16+18+24)(16+18−24) = 58·10 — verify the factored form",
          hint: "a=4, b=3: (16+18+24)(16+18−24)"
        }
      }
    ],
    resources: [
      { name: "AoPS Vol. 1 — Ch. 5–8", type: "Book", url: "https://artofproblemsolving.com/store/book/aops-vol1", tag: "Primary" },
      { name: "Alcumus — Algebra", type: "Practice", url: "https://artofproblemsolving.com/alcumus", tag: "Primary" },
      { name: "Evan Chen's Algebra Notes", type: "PDF", url: "https://web.evanchen.cc/handouts.html", tag: "Secondary" },
      { name: "AMC 10 Algebra Problems", type: "Past Papers", url: "https://artofproblemsolving.com/wiki/index.php/AMC_10_Problems_and_Solutions", tag: "Drill" },
    ]
  },
  geometry: {
    label: "Geometry",
    icon: "△",
    color: "#0891b2",
    bg: "#e0f7fa",
    border: "#b2ebf2",
    progress: 45,
    concepts: [
      {
        id: "shoelace",
        title: "Shoelace Theorem",
        level: "AMC 10/12",
        body: `Given polygon vertices (x₁,y₁), (x₂,y₂), …, (xₙ,yₙ) in order:

Area = ½|Σᵢ(xᵢyᵢ₊₁ − xᵢ₊₁yᵢ)|

where indices wrap (xₙ₊₁ = x₁, yₙ₊₁ = y₁).

Mnemonic: cross-multiply diagonally, sum, take half the absolute difference. Works for any simple polygon — concave or convex.`,
        check: {
          q: "Find area of triangle with vertices (0,0), (4,0), (1,3).",
          a: "6",
          hint: "½|0·0−4·0 + 4·3−1·0 + 1·0−0·3| = ½|12| = 6"
        }
      },
      {
        id: "ptolemy",
        title: "Ptolemy's Theorem",
        level: "AIME",
        body: `For a cyclic quadrilateral ABCD:

AC · BD = AB · CD + AD · BC

(product of diagonals = sum of products of opposite sides)

Converse: if AC · BD = AB · CD + AD · BC, then ABCD is cyclic.

Extended Ptolemy (inequality): for any quadrilateral, AC · BD ≤ AB · CD + AD · BC.`,
        check: {
          q: "In cyclic quad ABCD, AB=3, BC=4, CD=5, DA=6 and BD=7. Find AC.",
          a: "Use Ptolemy: AC·7 = 3·5 + 6·4 = 15+24 = 39, so AC = 39/7",
          hint: "AC·BD = AB·CD + AD·BC"
        }
      },
      {
        id: "power-point",
        title: "Power of a Point",
        level: "AMC 10/12",
        body: `For a point P and circle with center O, radius r:

• Outside: PA · PB = PC · PD (for chords/secants through P)
• Inside: PA · PB = PC · PD (same relation)
• Tangent: PT² = PA · PB

Power of P = PO² − r² (negative inside, positive outside)

Key: power is constant regardless of which chord/secant you pick.`,
        check: {
          q: "Two chords AB and CD intersect inside a circle at P. If PA=3, PB=8, PC=4, find PD.",
          a: "6",
          hint: "PA·PB = PC·PD ⟹ 24 = 4·PD"
        }
      }
    ],
    resources: [
      { name: "AoPS Vol. 2 — Geometry", type: "Book", url: "https://artofproblemsolving.com/store/book/aops-vol2", tag: "Primary" },
      { name: "Evan Chen's Euclidean Geometry (EGMO)", type: "Book", url: "https://web.evanchen.cc/geombook.html", tag: "Advanced" },
      { name: "Alcumus — Geometry", type: "Practice", url: "https://artofproblemsolving.com/alcumus", tag: "Primary" },
      { name: "AIME Geometry Archive", type: "Past Papers", url: "https://artofproblemsolving.com/wiki/index.php/AIME_Problems_and_Solutions", tag: "Drill" },
    ]
  },
  numtheory: {
    label: "Number Theory",
    icon: "ℤ",
    color: "#7c3aed",
    bg: "#f5f3ff",
    border: "#ddd6fe",
    progress: 38,
    concepts: [
      {
        id: "crt",
        title: "Chinese Remainder Theorem",
        level: "AMC 12 / AIME",
        body: `If m₁, m₂, …, mₖ are pairwise coprime, the system:
  x ≡ a₁ (mod m₁)
  x ≡ a₂ (mod m₂)  …

has a unique solution mod M = m₁m₂⋯mₖ.

Construction: Mᵢ = M/mᵢ, find Mᵢ⁻¹ mod mᵢ, then x = Σ aᵢMᵢMᵢ⁻¹ (mod M).

Shortcut for two equations: find LCM, enumerate residues, or use substitution.`,
        check: {
          q: "Find x with 0 < x < 100 such that x ≡ 2 (mod 3) and x ≡ 3 (mod 5).",
          a: "83",
          hint: "Solutions: 8, 23, 38, 53, 68, 83, 98 — but check 0<x<100 carefully; x=8 is smallest, but list all"
        }
      },
      {
        id: "euler-totient",
        title: "Euler's Totient & Fermat",
        level: "AIME",
        body: `φ(n) = number of integers in [1,n] coprime to n.

Formulas:
• φ(pᵏ) = pᵏ − pᵏ⁻¹ = pᵏ(1 − 1/p)
• φ(mn) = φ(m)φ(n) if gcd(m,n)=1
• φ(n) = n · Π(1 − 1/p) over prime p|n

Euler's Theorem: if gcd(a,n)=1, then aᵠ⁽ⁿ⁾ ≡ 1 (mod n)
Fermat's Little: if p prime, aᵖ ≡ a (mod p)`,
        check: {
          q: "Compute 2¹⁰⁰ mod 101.",
          a: "1 (since 101 is prime, Fermat gives 2¹⁰⁰ ≡ 1 mod 101)",
          hint: "101 is prime → use Fermat's Little Theorem"
        }
      }
    ],
    resources: [
      { name: "AoPS Vol. 1 — Ch. 11–13 (NT)", type: "Book", url: "https://artofproblemsolving.com/store/book/aops-vol1", tag: "Primary" },
      { name: "Evan Chen's Number Theory Notes", type: "PDF", url: "https://web.evanchen.cc/handouts.html", tag: "Secondary" },
      { name: "Alcumus — Number Theory", type: "Practice", url: "https://artofproblemsolving.com/alcumus", tag: "Primary" },
      { name: "AIME NT Problem Archive", type: "Past Papers", url: "https://artofproblemsolving.com/wiki/index.php/AIME_Problems_and_Solutions", tag: "Drill" },
    ]
  },
  combo: {
    label: "Combinatorics",
    icon: "⊕",
    color: "#059669",
    bg: "#ecfdf5",
    border: "#a7f3d0",
    progress: 55,
    concepts: [
      {
        id: "stars-bars",
        title: "Stars and Bars",
        level: "AMC 10/12",
        body: `The number of ways to place n identical objects into k distinct bins:

• No restrictions: C(n+k−1, k−1)
• Each bin ≥ 1: C(n−1, k−1)

Intuition: n stars and k−1 bars — count arrangements. The bars divide stars into groups.

Extension: solutions to x₁+x₂+⋯+xₖ = n with xᵢ ≥ 0 is C(n+k−1, k−1).`,
        check: {
          q: "How many solutions does x+y+z = 10 have with x,y,z non-negative integers?",
          a: "C(12,2) = 66",
          hint: "n=10, k=3: C(10+3−1, 3−1) = C(12,2)"
        }
      },
      {
        id: "pih",
        title: "Pigeonhole Principle",
        level: "AMC 8/10",
        body: `If n+1 pigeons go into n holes, at least one hole has ≥ 2 pigeons.

Generalized: if kn+1 items go into n bins, some bin has ≥ k+1 items.

Construction recipe:
1. Identify what the "pigeons" and "holes" are.
2. Count: items > bins → guaranteed collision.

Often the hard part is finding the right partition (the "holes").`,
        check: {
          q: "In a group of 13 people, must at least 2 share a birth month?",
          a: "Yes. 13 people, 12 months — by Pigeonhole, some month has ≥ 2.",
          hint: "pigeons = people, holes = months, 13 > 12"
        }
      },
      {
        id: "inclusion-exclusion",
        title: "Inclusion-Exclusion",
        level: "AMC 10/12",
        body: `|A ∪ B ∪ C| = |A|+|B|+|C| − |A∩B| − |A∩C| − |B∩C| + |A∩B∩C|

General: |⋃Aᵢ| = Σ|Aᵢ| − Σ|Aᵢ∩Aⱼ| + Σ|Aᵢ∩Aⱼ∩Aₖ| − …

Derangements (0 fixed points): Dₙ = n!·Σₖ₌₀ⁿ (−1)ᵏ/k! ≈ n!/e`,
        check: {
          q: "How many integers from 1–100 are divisible by 2, 3, or 5?",
          a: "74",
          hint: "Use |A∪B∪C| = 50+33+20 − 16−10−6 + 3 = 74"
        }
      }
    ],
    resources: [
      { name: "AoPS Vol. 1 — Ch. 14–17 (Counting)", type: "Book", url: "https://artofproblemsolving.com/store/book/aops-vol1", tag: "Primary" },
      { name: "AoPS Intermediate Counting & Probability", type: "Book", url: "https://artofproblemsolving.com/store/book/intermediate-counting", tag: "Primary" },
      { name: "Alcumus — Counting & Probability", type: "Practice", url: "https://artofproblemsolving.com/alcumus", tag: "Primary" },
      { name: "Evan Chen's Combo Notes", type: "PDF", url: "https://web.evanchen.cc/handouts.html", tag: "Secondary" },
    ]
  }
};

const MILESTONES = [
  {
    tier: "AMC 8",
    color: "#10b981",
    bg: "#d1fae5",
    weeks: "Weeks 1–3",
    topics: ["Basic Algebra", "Arithmetic", "Geometry Basics", "Intro Counting"],
    target: "Score ≥ 20/25",
    resources: [
      { name: "AMC 8 Past Papers (2015–2024)", url: "https://artofproblemsolving.com/wiki/index.php/AMC_8_Problems_and_Solutions" },
      { name: "AoPS Prealgebra", url: "https://artofproblemsolving.com/store/book/prealgebra" },
      { name: "MAA AMC 8 Official", url: "https://maa.org/math-competitions/amc-8" },
    ]
  },
  {
    tier: "AMC 10/12",
    color: "#4f46e5",
    bg: "#e0e7ff",
    weeks: "Weeks 4–9",
    topics: ["Vieta's / Poly", "Circles & Trig", "Modular Arithmetic", "Combinatorics"],
    target: "AMC 10: ≥ 100 / AMC 12: ≥ 90",
    resources: [
      { name: "AMC 10/12 Past Papers", url: "https://artofproblemsolving.com/wiki/index.php/AMC_10_Problems_and_Solutions" },
      { name: "AoPS Vol. 1 & 2", url: "https://artofproblemsolving.com/store" },
      { name: "Alcumus (adaptive)", url: "https://artofproblemsolving.com/alcumus" },
      { name: "AMC Trivial (online drills)", url: "https://amctrivial.com" },
    ]
  },
  {
    tier: "AIME",
    color: "#b45309",
    bg: "#fef3c7",
    weeks: "Weeks 10–14",
    topics: ["CRT & NT", "Ptolemy & Adv. Geo", "Recursion", "Generating Functions"],
    target: "AIME Score ≥ 7",
    resources: [
      { name: "AIME Past Papers", url: "https://artofproblemsolving.com/wiki/index.php/AIME_Problems_and_Solutions" },
      { name: "Evan Chen's OTIS Materials", url: "https://web.evanchen.cc/otis.html" },
      { name: "AoPS AIME forums", url: "https://artofproblemsolving.com/community/c4_contests" },
    ]
  }
];

const PRACTICE_PROBLEMS = [
  { id: 1, level: "AMC 8", topic: "Algebra", difficulty: 200,
    q: "If 3x + 7 = 22, what is the value of 6x − 4?",
    a: "26", hint: "Solve for x first: x = 5, then 6(5)−4 = 26" },
  { id: 2, level: "AMC 10", topic: "Geometry", difficulty: 280,
    q: "A circle has area 25π. What is its circumference?",
    a: "10π", hint: "Area = πr² = 25π ⟹ r = 5, circumference = 2πr = 10π" },
  { id: 3, level: "AMC 10", topic: "Number Theory", difficulty: 320,
    q: "What is the remainder when 7²⁰²³ is divided by 4?",
    a: "3", hint: "7 ≡ 3 (mod 4), 3¹ = 3, 3² = 1 (mod 4), so 7^odd ≡ 3 (mod 4)" },
  { id: 4, level: "AMC 12", topic: "Combinatorics", difficulty: 380,
    q: "How many 3-digit numbers have digits summing to exactly 9?",
    a: "55", hint: "Stars & bars with leading digit ≥ 1: substitute a=x₁−1 → count non-neg solutions" },
  { id: 5, level: "AMC 10", topic: "Algebra", difficulty: 260,
    q: "The sum of two numbers is 16 and their product is 55. What is the sum of their squares?",
    a: "146", hint: "(a+b)² − 2ab = 256 − 110 = 146" },
  { id: 6, level: "AMC 8", topic: "Counting", difficulty: 180,
    q: "How many ways can you choose 2 books from a shelf of 7 distinct books?",
    a: "21", hint: "C(7,2) = 7!/(2!5!) = 21" },
  { id: 7, level: "AMC 12", topic: "Number Theory", difficulty: 400,
    q: "Find the last two digits of 17¹⁰⁰.",
    a: "01", hint: "φ(100)=40, 17^40≡1(mod100), 100=2·40+20, need 17²⁰ mod 100 = 1" },
  { id: 8, level: "AMC 10", topic: "Geometry", difficulty: 300,
    q: "Triangle ABC has area 24. D is midpoint of BC. What is area of ABD?",
    a: "12", hint: "Median divides triangle into two equal-area halves" },
];

const CALENDAR = [
  { week: 1, label: "Foundations", tasks: ["Arithmetic fluency drills", "AMC 8 mock (2022)", "AoPS Ch. 1–2"], tag: "AMC 8" },
  { week: 2, label: "Algebra I", tasks: ["Linear & quadratic equations", "AM-GM introduction", "Alcumus: Algebra set"], tag: "AMC 8" },
  { week: 3, label: "Geometry I", tasks: ["Area formulas, Pythagorean triples", "Shoelace theorem", "AMC 8 mock (2023)"], tag: "AMC 8" },
  { week: 4, label: "Algebra II", tasks: ["Vieta's Formulas", "Polynomials & factoring", "AMC 10 problems #1–15"], tag: "AMC 10" },
  { week: 5, label: "Number Theory I", tasks: ["Divisibility, GCD/LCM", "Modular arithmetic intro", "Past AMC 10 NT problems"], tag: "AMC 10" },
  { week: 6, label: "Combinatorics I", tasks: ["Counting principles", "Stars & bars", "Inclusion-exclusion"], tag: "AMC 10" },
  { week: 7, label: "Geometry II", tasks: ["Circle theorems", "Power of a point", "Ptolemy's theorem intro"], tag: "AMC 10/12" },
  { week: 8, label: "Algebra III", tasks: ["Functional equations", "Complex numbers basics", "Sophie Germain identity"], tag: "AMC 12" },
  { week: 9, label: "Full AMC Mock", tasks: ["AMC 10A 2023 full exam", "AMC 12A 2022 full exam", "Error analysis"], tag: "AMC 10/12" },
  { week: 10, label: "AIME NT", tasks: ["CRT & advanced mod", "Euler totient", "AIME 2020 NT problems"], tag: "AIME" },
  { week: 11, label: "AIME Geometry", tasks: ["Coordinates + vectors", "3D geometry", "AIME geo problem sets"], tag: "AIME" },
  { week: 12, label: "AIME Combo", tasks: ["Generating functions", "Recursion & DP", "AIME combo archive"], tag: "AIME" },
  { week: 13, label: "Mock AIME I", tasks: ["AIME I 2022 (timed)", "AIME II 2021 (timed)", "Evan Chen OTIS sets"], tag: "AIME" },
  { week: 14, label: "Review & Polish", tasks: ["Weak area deep-dive", "Speed drills", "Final mock exam"], tag: "AIME" },
];

const EXTERNAL_RESOURCES = [
  { name: "AoPS Wiki", desc: "Theorems, problem archives, solutions", url: "https://artofproblemsolving.com/wiki/index.php/Main_Page", tag: "Reference" },
  { name: "Alcumus", desc: "Adaptive problem system by AoPS", url: "https://artofproblemsolving.com/alcumus", tag: "Practice" },
  { name: "MAA AMC Portal", desc: "Official AMC 8/10/12 resources", url: "https://maa.org/math-competitions", tag: "Official" },
  { name: "AMC Trivial", desc: "Short computational drill problems", url: "https://amctrivial.com", tag: "Drill" },
  { name: "Evan Chen's Site", desc: "OTIS, EGMO, lecture notes", url: "https://web.evanchen.cc/exams.html", tag: "Advanced" },
  { name: "AOPS Vol. 1", desc: "Core competition math textbook", url: "https://artofproblemsolving.com/store/book/aops-vol1", tag: "Book" },
  { name: "AOPS Vol. 2", desc: "Advanced competition math textbook", url: "https://artofproblemsolving.com/store/book/aops-vol2", tag: "Book" },
  { name: "Intermediate C&P", desc: "AoPS Counting & Probability book", url: "https://artofproblemsolving.com/store/book/intermediate-counting", tag: "Book" },
  { name: "AIME Archive", desc: "All past AIME exams + solutions", url: "https://artofproblemsolving.com/wiki/index.php/AIME_Problems_and_Solutions", tag: "Practice" },
  { name: "AoPS Community", desc: "Forum: AMC/AIME/MATHCOUNTS", url: "https://artofproblemsolving.com/community", tag: "Community" },
  { name: "Brilliant.org", desc: "Interactive problem sets", url: "https://brilliant.org/math/", tag: "Practice" },
  { name: "MATHCOUNTS Archive", desc: "Middle-school to AMC 8 bridge", url: "https://mathcounts.org/page/past-competitions", tag: "Practice" },
];

// ── HELPERS ──────────────────────────────────────────────────────────────────

const TAG_COLORS = {
  "Primary": { bg: "#dbeafe", color: "#1d4ed8" },
  "Secondary": { bg: "#fef9c3", color: "#854d0e" },
  "Advanced": { bg: "#fce7f3", color: "#9d174d" },
  "Drill": { bg: "#dcfce7", color: "#166534" },
  "Reference": { bg: "#ede9fe", color: "#5b21b6" },
  "Practice": { bg: "#dcfce7", color: "#166534" },
  "Official": { bg: "#dbeafe", color: "#1d4ed8" },
  "Book": { bg: "#fef3c7", color: "#92400e" },
  "Community": { bg: "#f3e8ff", color: "#6b21a8" },
};

function Tag({ label }) {
  const s = TAG_COLORS[label] || { bg: "#f1f5f9", color: "#475569" };
  return (
    <span style={{
      background: s.bg, color: s.color,
      fontSize: 11, fontWeight: 600, padding: "2px 8px",
      borderRadius: 4, letterSpacing: "0.03em", whiteSpace: "nowrap"
    }}>{label}</span>
  );
}

function ProgressBar({ value, color }) {
  return (
    <div style={{ background: "#f1f5f9", borderRadius: 999, height: 7, overflow: "hidden" }}>
      <div style={{
        width: `${value}%`, height: "100%", borderRadius: 999,
        background: color, transition: "width 0.8s ease"
      }} />
    </div>
  );
}

// ── COMPONENTS ───────────────────────────────────────────────────────────────

function TopicHub({ topicKey }) {
  const topic = TOPICS[topicKey];
  const [openCard, setOpenCard] = useState(null);
  const [checkedAnswers, setCheckedAnswers] = useState({});
  const [userAnswers, setUserAnswers] = useState({});

  function checkAnswer(id, answer, correct) {
    setCheckedAnswers(prev => ({ ...prev, [id]: answer.trim().toLowerCase() === correct.toLowerCase() ? "correct" : "wrong" }));
  }

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
        <div style={{
          width: 42, height: 42, borderRadius: 10, background: topic.bg,
          border: `1.5px solid ${topic.border}`, display: "flex", alignItems: "center",
          justifyContent: "center", fontSize: 20, fontWeight: 700, color: topic.color
        }}>{topic.icon}</div>
        <div>
          <div style={{ fontSize: 20, fontWeight: 700, color: "#0f172a" }}>{topic.label}</div>
          <div style={{ fontSize: 13, color: "#64748b" }}>Progress: {topic.progress}%</div>
        </div>
        <div style={{ flex: 1, marginLeft: 16 }}>
          <ProgressBar value={topic.progress} color={topic.color} />
        </div>
      </div>

      {/* Concept Cards */}
      <div style={{ marginBottom: 28 }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: "#94a3b8", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 10 }}>
          Concept Cards
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {topic.concepts.map(c => (
            <div key={c.id} style={{
              border: `1px solid ${openCard === c.id ? topic.color : "#e2e8f0"}`,
              borderRadius: 10, background: "#fff", overflow: "hidden",
              transition: "border-color 0.2s"
            }}>
              <button
                onClick={() => setOpenCard(openCard === c.id ? null : c.id)}
                style={{
                  width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between",
                  padding: "13px 16px", background: "none", border: "none", cursor: "pointer",
                  gap: 12
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ fontSize: 15, fontWeight: 600, color: "#0f172a" }}>{c.title}</span>
                  <span style={{ fontSize: 11, color: topic.color, background: topic.bg, border: `1px solid ${topic.border}`, borderRadius: 4, padding: "2px 7px", fontWeight: 600 }}>
                    {c.level}
                  </span>
                </div>
                <span style={{ color: topic.color, fontSize: 18, lineHeight: 1 }}>
                  {openCard === c.id ? "▲" : "▼"}
                </span>
              </button>

              {openCard === c.id && (
                <div style={{ padding: "0 16px 16px", borderTop: `1px solid ${topic.border}` }}>
                  <div style={{
                    marginTop: 14, padding: 14, background: "#f8fafc", borderRadius: 8,
                    fontSize: 13.5, lineHeight: 1.75, color: "#1e293b",
                    fontFamily: "ui-monospace, 'Cascadia Code', monospace",
                    whiteSpace: "pre-line"
                  }}>{c.body}</div>

                  <div style={{ marginTop: 14, padding: 14, background: topic.bg, borderRadius: 8, border: `1px solid ${topic.border}` }}>
                    <div style={{ fontSize: 12, fontWeight: 700, color: topic.color, textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 7 }}>
                      ⚡ Quick Check
                    </div>
                    <div style={{ fontSize: 13.5, color: "#1e293b", marginBottom: 12, fontWeight: 500 }}>{c.check.q}</div>
                    <div style={{ display: "flex", gap: 8 }}>
                      <input
                        type="text"
                        placeholder="Your answer…"
                        value={userAnswers[c.id] || ""}
                        onChange={e => setUserAnswers(prev => ({ ...prev, [c.id]: e.target.value }))}
                        onKeyDown={e => e.key === "Enter" && checkAnswer(c.id, userAnswers[c.id] || "", c.check.a)}
                        style={{
                          flex: 1, fontSize: 13, padding: "7px 11px", border: "1px solid #cbd5e1",
                          borderRadius: 6, background: "#fff", outline: "none"
                        }}
                      />
                      <button
                        onClick={() => checkAnswer(c.id, userAnswers[c.id] || "", c.check.a)}
                        style={{
                          fontSize: 12, fontWeight: 600, padding: "7px 14px",
                          background: topic.color, color: "#fff", border: "none",
                          borderRadius: 6, cursor: "pointer"
                        }}
                      >Check</button>
                    </div>
                    {checkedAnswers[c.id] === "correct" && (
                      <div style={{ marginTop: 9, fontSize: 13, color: "#059669", fontWeight: 600 }}>✓ Correct!</div>
                    )}
                    {checkedAnswers[c.id] === "wrong" && (
                      <div style={{ marginTop: 9, fontSize: 13, color: "#dc2626" }}>
                        ✗ Not quite. Hint: {c.check.hint}
                        <div style={{ marginTop: 4, fontWeight: 600, color: "#1e293b" }}>Answer: {c.check.a}</div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Resources Table */}
      <div>
        <div style={{ fontSize: 13, fontWeight: 600, color: "#94a3b8", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 10 }}>
          Resource Hub
        </div>
        <div style={{ border: "1px solid #e2e8f0", borderRadius: 10, overflow: "hidden" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "#f8fafc" }}>
                {["Resource", "Type", "Priority"].map(h => (
                  <th key={h} style={{ padding: "9px 14px", textAlign: "left", fontSize: 12, fontWeight: 600, color: "#64748b", letterSpacing: "0.05em" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {topic.resources.map((r, i) => (
                <tr key={i} style={{ borderTop: "1px solid #f1f5f9" }}>
                  <td style={{ padding: "11px 14px" }}>
                    <a href={r.url} target="_blank" rel="noreferrer" style={{ color: topic.color, fontWeight: 600, fontSize: 13.5, textDecoration: "none" }}>
                      {r.name} ↗
                    </a>
                  </td>
                  <td style={{ padding: "11px 14px", fontSize: 13, color: "#64748b" }}>{r.type}</td>
                  <td style={{ padding: "11px 14px" }}><Tag label={r.tag} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function StudyPlan() {
  const tierColors = { "AMC 8": "#10b981", "AMC 10": "#4f46e5", "AMC 10/12": "#7c3aed", "AMC 12": "#b45309", "AIME": "#b45309" };

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        {MILESTONES.map((m, i) => (
          <div key={i} style={{ display: "flex", gap: 0, marginBottom: 16 }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginRight: 18, flexShrink: 0 }}>
              <div style={{
                width: 36, height: 36, borderRadius: "50%", background: m.bg,
                border: `2px solid ${m.color}`, display: "flex", alignItems: "center",
                justifyContent: "center", fontSize: 13, fontWeight: 800, color: m.color
              }}>{i + 1}</div>
              {i < MILESTONES.length - 1 && (
                <div style={{ width: 2, flex: 1, background: "#e2e8f0", minHeight: 20, marginTop: 6 }} />
              )}
            </div>
            <div style={{ flex: 1, padding: "14px 18px", background: "#fff", border: "1px solid #e2e8f0", borderRadius: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                <div style={{ fontSize: 16, fontWeight: 700, color: m.color }}>{m.tier}</div>
                <div style={{ fontSize: 12, color: "#94a3b8", fontWeight: 500 }}>{m.weeks}</div>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 10 }}>
                {m.topics.map(t => (
                  <span key={t} style={{ fontSize: 12, padding: "3px 9px", background: m.bg, color: m.color, borderRadius: 4, fontWeight: 500 }}>{t}</span>
                ))}
              </div>
              <div style={{ fontSize: 12, color: "#64748b", fontWeight: 600, marginBottom: 10 }}>
                🎯 Target: {m.target}
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {m.resources.map((r, j) => (
                  <a key={j} href={r.url} target="_blank" rel="noreferrer" style={{
                    fontSize: 11.5, color: m.color, background: m.bg, padding: "4px 10px",
                    borderRadius: 4, textDecoration: "none", fontWeight: 500
                  }}>{r.name} ↗</a>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Calendar */}
      <div style={{ fontSize: 13, fontWeight: 600, color: "#94a3b8", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 12 }}>
        14-Week Session Calendar
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 10 }}>
        {CALENDAR.map(w => {
          const tagColor = tierColors[w.tag] || "#64748b";
          return (
            <div key={w.week} style={{ border: "1px solid #e2e8f0", borderRadius: 9, padding: "12px 14px", background: "#fff" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 7 }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: "#94a3b8" }}>WK {w.week}</span>
                <span style={{ fontSize: 10, fontWeight: 700, color: tagColor, background: tagColor + "18", padding: "2px 7px", borderRadius: 3 }}>{w.tag}</span>
              </div>
              <div style={{ fontSize: 13.5, fontWeight: 700, color: "#0f172a", marginBottom: 8 }}>{w.label}</div>
              <ul style={{ margin: 0, paddingLeft: 14 }}>
                {w.tasks.map((t, i) => (
                  <li key={i} style={{ fontSize: 12, color: "#475569", marginBottom: 3, lineHeight: 1.5 }}>{t}</li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function PracticeTerminal() {
  const [idx, setIdx] = useState(0);
  const [userAns, setUserAns] = useState("");
  const [status, setStatus] = useState(null); // null | "correct" | "wrong"
  const [showHint, setShowHint] = useState(false);
  const [showAns, setShowAns] = useState(false);
  const [score, setScore] = useState({ correct: 0, attempted: 0 });
  const [timer, setTimer] = useState(0);
  const [running, setRunning] = useState(true);
  const intervalRef = useRef(null);
  const inputRef = useRef(null);

  const prob = PRACTICE_PROBLEMS[idx];

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => setTimer(t => t + 1), 1000);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [running]);

  useEffect(() => {
    setTimer(0); setRunning(true);
    setUserAns(""); setStatus(null); setShowHint(false); setShowAns(false);
    inputRef.current?.focus();
  }, [idx]);

  function submit() {
    if (!userAns.trim()) return;
    const correct = userAns.trim().toLowerCase() === prob.a.toLowerCase();
    setStatus(correct ? "correct" : "wrong");
    setRunning(false);
    setScore(s => ({ correct: s.correct + (correct ? 1 : 0), attempted: s.attempted + 1 }));
  }

  function next() {
    setIdx(i => (i + 1) % PRACTICE_PROBLEMS.length);
  }

  const diffColor = prob.difficulty < 250 ? "#10b981" : prob.difficulty < 350 ? "#f59e0b" : "#ef4444";
  const mm = String(Math.floor(timer / 60)).padStart(2, "0");
  const ss = String(timer % 60).padStart(2, "0");

  return (
    <div>
      {/* Header stats */}
      <div style={{ display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap" }}>
        {[
          { label: "Score", value: `${score.correct}/${score.attempted}` },
          { label: "Accuracy", value: score.attempted ? `${Math.round(score.correct / score.attempted * 100)}%` : "—" },
          { label: "Time", value: `${mm}:${ss}` },
          { label: "Problem", value: `${idx + 1} / ${PRACTICE_PROBLEMS.length}` },
        ].map(s => (
          <div key={s.label} style={{ flex: 1, minWidth: 100, background: "#f8fafc", borderRadius: 8, padding: "10px 14px", border: "1px solid #e2e8f0" }}>
            <div style={{ fontSize: 11, color: "#94a3b8", fontWeight: 600, letterSpacing: "0.07em", textTransform: "uppercase" }}>{s.label}</div>
            <div style={{ fontSize: 20, fontWeight: 700, color: "#0f172a", marginTop: 3 }}>{s.value}</div>
          </div>
        ))}
      </div>

      {/* Problem card */}
      <div style={{
        border: "1.5px solid #e2e8f0", borderRadius: 12, background: "#fff",
        padding: "22px 24px", marginBottom: 16
      }}>
        <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
          <span style={{ fontSize: 12, fontWeight: 700, color: "#4f46e5", background: "#eef2ff", padding: "3px 9px", borderRadius: 4 }}>{prob.level}</span>
          <span style={{ fontSize: 12, fontWeight: 600, color: "#64748b", background: "#f1f5f9", padding: "3px 9px", borderRadius: 4 }}>{prob.topic}</span>
          <span style={{ fontSize: 12, fontWeight: 700, color: diffColor, background: diffColor + "18", padding: "3px 9px", borderRadius: 4 }}>
            Diff: {prob.difficulty}
          </span>
        </div>

        <div style={{ fontSize: 16.5, fontWeight: 600, color: "#0f172a", lineHeight: 1.65, marginBottom: 20 }}>
          {prob.q}
        </div>

        <div style={{ display: "flex", gap: 8 }}>
          <input
            ref={inputRef}
            type="text"
            value={userAns}
            onChange={e => setUserAns(e.target.value)}
            onKeyDown={e => e.key === "Enter" && !status && submit()}
            placeholder="Enter your answer…"
            disabled={!!status}
            style={{
              flex: 1, fontSize: 14, padding: "10px 14px",
              border: status === "correct" ? "2px solid #10b981" : status === "wrong" ? "2px solid #ef4444" : "1.5px solid #cbd5e1",
              borderRadius: 8, background: "#fff", outline: "none"
            }}
          />
          {!status && (
            <button onClick={submit} style={{
              padding: "10px 20px", background: "#4f46e5", color: "#fff",
              border: "none", borderRadius: 8, fontWeight: 700, fontSize: 14, cursor: "pointer"
            }}>Submit</button>
          )}
        </div>

        {status === "correct" && (
          <div style={{ marginTop: 14, padding: "12px 16px", background: "#d1fae5", borderRadius: 8, color: "#065f46", fontWeight: 600, fontSize: 14 }}>
            ✓ Correct! Solved in {mm}:{ss}
          </div>
        )}
        {status === "wrong" && !showAns && (
          <div style={{ marginTop: 14, padding: "12px 16px", background: "#fee2e2", borderRadius: 8, color: "#991b1b", fontSize: 14 }}>
            ✗ Incorrect.
            {showHint && <div style={{ marginTop: 6, fontWeight: 500 }}>💡 {prob.hint}</div>}
          </div>
        )}
        {showAns && (
          <div style={{ marginTop: 14, padding: "12px 16px", background: "#fef9c3", borderRadius: 8, color: "#78350f", fontSize: 14 }}>
            <strong>Answer:</strong> {prob.a}<br />
            <span style={{ opacity: 0.8 }}>💡 {prob.hint}</span>
          </div>
        )}
      </div>

      {/* Actions */}
      <div style={{ display: "flex", gap: 9, flexWrap: "wrap" }}>
        {!status && (
          <button onClick={() => setShowHint(h => !h)} style={{
            fontSize: 13, padding: "8px 16px", background: "#fff", color: "#64748b",
            border: "1px solid #e2e8f0", borderRadius: 7, cursor: "pointer", fontWeight: 500
          }}>💡 Hint</button>
        )}
        {!status && (
          <button onClick={() => { setShowAns(true); setRunning(false); setScore(s => ({ ...s, attempted: s.attempted + 1 })); }} style={{
            fontSize: 13, padding: "8px 16px", background: "#fff", color: "#64748b",
            border: "1px solid #e2e8f0", borderRadius: 7, cursor: "pointer", fontWeight: 500
          }}>Show Answer</button>
        )}
        <button onClick={next} style={{
          fontSize: 13, padding: "8px 18px", background: "#4f46e5", color: "#fff",
          border: "none", borderRadius: 7, cursor: "pointer", fontWeight: 600
        }}>Next Problem →</button>
        <button onClick={() => setIdx(Math.floor(Math.random() * PRACTICE_PROBLEMS.length))} style={{
          fontSize: 13, padding: "8px 16px", background: "#fff", color: "#64748b",
          border: "1px solid #e2e8f0", borderRadius: 7, cursor: "pointer"
        }}>🎲 Random</button>
      </div>

      {/* Problem list */}
      <div style={{ marginTop: 22 }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: "#94a3b8", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 10 }}>
          Problem Set
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {PRACTICE_PROBLEMS.map((p, i) => {
            const dc = p.difficulty < 250 ? "#10b981" : p.difficulty < 350 ? "#f59e0b" : "#ef4444";
            return (
              <button key={p.id} onClick={() => setIdx(i)} style={{
                padding: "7px 14px", borderRadius: 7, border: `1.5px solid ${i === idx ? "#4f46e5" : "#e2e8f0"}`,
                background: i === idx ? "#eef2ff" : "#fff", color: i === idx ? "#4f46e5" : "#475569",
                fontWeight: i === idx ? 700 : 500, fontSize: 13, cursor: "pointer"
              }}>
                #{p.id} <span style={{ color: dc, fontSize: 11, fontWeight: 700 }}>{p.difficulty}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function Resources() {
  const [filter, setFilter] = useState("All");
  const tags = ["All", ...Array.from(new Set(EXTERNAL_RESOURCES.map(r => r.tag)))];
  const filtered = filter === "All" ? EXTERNAL_RESOURCES : EXTERNAL_RESOURCES.filter(r => r.tag === filter);

  return (
    <div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 18 }}>
        {tags.map(t => (
          <button key={t} onClick={() => setFilter(t)} style={{
            fontSize: 12, fontWeight: 600, padding: "5px 13px",
            borderRadius: 6, border: `1.5px solid ${filter === t ? "#4f46e5" : "#e2e8f0"}`,
            background: filter === t ? "#eef2ff" : "#fff",
            color: filter === t ? "#4f46e5" : "#64748b", cursor: "pointer"
          }}>{t}</button>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 12 }}>
        {filtered.map((r, i) => (
          <a key={i} href={r.url} target="_blank" rel="noreferrer" style={{ textDecoration: "none" }}>
            <div style={{
              border: "1px solid #e2e8f0", borderRadius: 10, padding: "14px 16px",
              background: "#fff", transition: "border-color 0.2s", cursor: "pointer"
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 6 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: "#4f46e5" }}>{r.name}</div>
                <Tag label={r.tag} />
              </div>
              <div style={{ fontSize: 13, color: "#64748b" }}>{r.desc}</div>
              <div style={{ marginTop: 8, fontSize: 11, color: "#94a3b8" }}>{r.url.replace("https://", "")}</div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}

// ── MAIN APP ─────────────────────────────────────────────────────────────────

export default function App() {
  const [section, setSection] = useState("plan");
  const [topic, setTopic] = useState("algebra");

  const NAV = [
    { id: "plan", label: "Study Plan", icon: "📅" },
    { id: "algebra", label: "Algebra", icon: "∑" },
    { id: "geometry", label: "Geometry", icon: "△" },
    { id: "numtheory", label: "Number Theory", icon: "ℤ" },
    { id: "combo", label: "Combinatorics", icon: "⊕" },
    { id: "practice", label: "Practice Terminal", icon: "⚡" },
    { id: "resources", label: "Resource Hub", icon: "📚" },
  ];

  const topicKeys = ["algebra", "geometry", "numtheory", "combo"];

  function setNav(id) {
    setSection(id);
    if (topicKeys.includes(id)) setTopic(id);
  }

  const title = {
    plan: "Study Plan & Calendar",
    algebra: "Algebra", geometry: "Geometry",
    numtheory: "Number Theory", combo: "Combinatorics",
    practice: "Practice Terminal", resources: "Resource Hub"
  }[section];

  const subtitle = {
    plan: "14-week summer roadmap: AMC 8 → AMC 10/12 → AIME",
    algebra: "Vieta's, AM-GM, Sophie Germain, and more",
    geometry: "Shoelace, Ptolemy, Power of a Point",
    numtheory: "CRT, Euler's Totient, Fermat",
    combo: "Stars & Bars, Pigeonhole, Inclusion-Exclusion",
    practice: "Timed computational drills — difficulty 180 to 400",
    resources: "Curated links: AoPS, Evan Chen, AMC Trivial, MAA"
  }[section];

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#f8fafc", fontFamily: "'Inter', system-ui, sans-serif" }}>
      {/* Sidebar */}
      <div style={{
        width: 220, flexShrink: 0, background: "#fff", borderRight: "1px solid #e2e8f0",
        display: "flex", flexDirection: "column", padding: "20px 0"
      }}>
        <div style={{ padding: "0 18px 20px", borderBottom: "1px solid #f1f5f9" }}>
          <div style={{ fontSize: 15, fontWeight: 800, color: "#0f172a", letterSpacing: "-0.02em" }}>CompMath</div>
          <div style={{ fontSize: 11, color: "#94a3b8", marginTop: 2 }}>AMC 8 · 10/12 · AIME</div>
        </div>

        <div style={{ padding: "12px 10px 0" }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: "#94a3b8", letterSpacing: "0.08em", textTransform: "uppercase", padding: "0 8px 6px" }}>Navigation</div>
          {NAV.map(n => (
            <button key={n.id} onClick={() => setNav(n.id)} style={{
              width: "100%", display: "flex", alignItems: "center", gap: 10,
              padding: "9px 10px", borderRadius: 8, border: "none",
              background: section === n.id ? "#eef2ff" : "transparent",
              color: section === n.id ? "#4f46e5" : "#475569",
              fontWeight: section === n.id ? 700 : 500,
              fontSize: 13.5, cursor: "pointer", textAlign: "left", transition: "all 0.15s"
            }}>
              <span style={{ fontSize: 15 }}>{n.icon}</span>
              {n.label}
            </button>
          ))}
        </div>

        <div style={{ marginTop: "auto", padding: "16px 18px", borderTop: "1px solid #f1f5f9" }}>
          <div style={{ fontSize: 11, color: "#94a3b8", marginBottom: 8, fontWeight: 600 }}>Overall Progress</div>
          {Object.entries(TOPICS).map(([k, t]) => (
            <div key={k} style={{ marginBottom: 7 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
                <span style={{ fontSize: 11, color: "#64748b" }}>{t.label}</span>
                <span style={{ fontSize: 11, fontWeight: 600, color: t.color }}>{t.progress}%</span>
              </div>
              <ProgressBar value={t.progress} color={t.color} />
            </div>
          ))}
        </div>
      </div>

      {/* Main */}
      <div style={{ flex: 1, overflow: "auto" }}>
        {/* Header */}
        <div style={{
          background: "#fff", borderBottom: "1px solid #e2e8f0",
          padding: "20px 32px", position: "sticky", top: 0, zIndex: 10
        }}>
          <div style={{ fontSize: 22, fontWeight: 800, color: "#0f172a", letterSpacing: "-0.02em" }}>{title}</div>
          <div style={{ fontSize: 13.5, color: "#64748b", marginTop: 3 }}>{subtitle}</div>
        </div>

        {/* Content */}
        <div style={{ padding: "28px 32px" }}>
          {section === "plan" && <StudyPlan />}
          {topicKeys.includes(section) && <TopicHub topicKey={section} />}
          {section === "practice" && <PracticeTerminal />}
          {section === "resources" && <Resources />}
        </div>
      </div>
    </div>
  );
}
