At a Navratri contest each dancer's routine is a string of steps, one lowercase letter per step. The routines of Kiran and Dev are `a` and `b`.

The judge picks **matched pairs**: a step of Kiran and the same letter step of Dev. The pairs must keep the order in both routines, and no step is used twice. Steps may be left out.

Each pair scores `1` point. A pair scores `k` **extra** points when the pair chosen just before it used the step right before it **in both routines**.

**Find the highest total score.** Write the function `bestScore(a, b, k)` (in Python and C: `best_score`).
