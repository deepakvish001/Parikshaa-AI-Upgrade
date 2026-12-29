Find the highest score from matching steps of two routines `a` and `b`.

- A routine is a string of steps, one lowercase letter per step.
- A **matched pair** is a step of `a` and the same letter step of `b`.
- Pairs keep the order in both routines, no step is used twice, and steps may be left out.
- Each pair scores `1` point.
- A pair scores `k` **extra** points when the pair chosen just before it used the step right before it **in both routines**.

**Return the highest total score.**

Write the function `bestScore(a, b, k)` (in Python and C: `best_score`).
