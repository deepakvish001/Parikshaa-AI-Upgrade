A night trail passes `n` enclosures in a row. Lighting enclosure `i` changes the visitors' score by `v[i]`. The score change can be negative, because some animals hide from light.

The manager wants **exactly `k` glowing stretches**. A stretch is a group of neighbouring enclosures that are all lit, and its length must be at least `a` and at most `b`. Two stretches must have at least one dark enclosure between them. All other enclosures stay dark.

**Find the largest possible sum of `v[i]` over the lit enclosures.** If `k` such stretches do not fit on the trail, say `IMPOSSIBLE`.

Write the function `bestGlow(v, k, a, b)` (in Python and C: `best_glow`). It returns the largest sum, or the value for "no" that the starter describes.
