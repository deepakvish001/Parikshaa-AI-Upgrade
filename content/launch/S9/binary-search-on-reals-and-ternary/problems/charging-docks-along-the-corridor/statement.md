A warehouse has one straight service corridor, the line `y = 0`. Drones wait at `n` drop points, and point `i` is at `(x[i], y[i])`. You may install at most `k` charging docks, each anywhere **on the corridor**, at any real position.

All drones have the same battery. A drone with range `R` is safe if at least one dock is at straight-line distance at most `R` from its drop point.

**Find the smallest range `R` for which the docks can be placed so that every drop point is safe.**

Write the function `minRange(x, y, k)` (in Python and C: `min_range`) that returns `R`.
