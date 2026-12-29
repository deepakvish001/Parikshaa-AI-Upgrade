**Count the tied houses: those whose walk to the first booth is as long as the walk to the second.**

- A village is a grid: there is one house at every point `(x, y)` with integers `0 ≤ x ≤ w` and `0 ≤ y ≤ h`.
- Two booths stand at two different houses, `(ax, ay)` and `(bx, by)`.
- A voter walks only along the grid lanes, so the walk from `(x, y)` to `(p, q)` has length `|x - p| + |y - q|`.
- You must answer `t` villages.

Write the function `tiedHouses(w, h, ax, ay, bx, by)` (in Python and C: `tied_houses`) that returns the count for one village.
