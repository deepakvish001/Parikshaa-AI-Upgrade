Find the largest sum of `v[i]` over lit enclosures when exactly `k` stretches are lit.

- `n` enclosures stand in a row. Lighting enclosure `i` changes the score by `v[i]`, which can be negative.
- A **stretch** is a group of neighbouring enclosures that are all lit. Its length is at least `a` and at most `b`.
- Two stretches need at least one dark enclosure between them.
- All other enclosures stay dark.

Write the function `bestGlow(v, k, a, b)` (in Python and C: `best_glow`). **Return the largest sum.** If `k` such stretches do not fit, say `IMPOSSIBLE`: return the value for "no" that the starter describes.
