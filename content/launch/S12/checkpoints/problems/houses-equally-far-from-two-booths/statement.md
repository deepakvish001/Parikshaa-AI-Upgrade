A village is a grid of houses: there is one house at every point `(x, y)` with integers `0 ≤ x ≤ w` and `0 ≤ y ≤ h`. Two polling booths stand at two different houses, `(ax, ay)` and `(bx, by)`.

A voter walks only along the grid lanes, so the walk from `(x, y)` to `(p, q)` has length `|x - p| + |y - q|`. A house is **tied** if its walk to the first booth is as long as its walk to the second.

**Count the tied houses.** You must answer `t` villages.

Write the function `tiedHouses(w, h, ax, ay, bx, by)` (in Python and C: `tied_houses`) that returns the count for one village.
