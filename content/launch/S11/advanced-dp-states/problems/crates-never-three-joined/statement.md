A stage floor is a grid with `h` rows and `w` columns. A cell is free (`.`) or has a pillar (`#`). The stage crew puts prop crates on free cells, at most one crate in a cell.

Two crates **touch** when their cells share a side. Crates that touch, directly or through other crates, form a group. For safety, **no group may have 3 or more crates**. A group of 1 or 2 is fine.

**Find the largest number of crates that can be placed, and the number of different sets of cells that reach it**, modulo `1000000007`.

Write the function `placeCrates(grid)` (in Python and C: `place_crates`) that returns both numbers.
