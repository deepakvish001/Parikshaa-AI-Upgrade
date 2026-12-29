A string `s` of the letters `R`, `G`, `Y` and `B` is a row of colour dots. You may remove pairs of dots that are **next to each other right now**:

- `RG` earns `x` points;
- `GR` earns `y` points.

After a removal the row **closes up**: the dots on both sides of the gap become neighbours. `Y` and `B` dots are never removed, and a pair can never jump over them. You may stop at any time.

**Print the largest total of points you can earn** (`0` if no pair can be removed).

Write the functions `removePairs(s, a, b)` and `bestPoints(s, x, y)` (in Python and C: `remove_pairs`, `best_points`). The row can have `5 · 10^5` dots, so searching it again after every removal is too slow. The total can pass `2^31`: use 64-bit integers.
