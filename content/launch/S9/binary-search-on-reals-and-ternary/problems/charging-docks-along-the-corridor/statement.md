**Find the smallest range `R` for which docks can be placed so that every drop point is safe.**

- There are `n` drop points, and point `i` is at `(x[i], y[i])`.
- You may install at most `k` docks, each anywhere **on the corridor**, the line `y = 0`, at any real position.
- A drop point is safe if at least one dock is at straight-line distance at most `R` from it.

Write the function `minRange(x, y, k)` (in Python and C: `min_range`) that returns `R`.
