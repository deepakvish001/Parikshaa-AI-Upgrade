**Find the fewest water cells to fill so that two patches of land become one.** The map is a grid of `n` rows and `m` columns. `L` is dry land and `.` is water. Two dry cells that share a side belong to the same **patch**, and the map has **exactly two patches**.

A filled water cell becomes dry land. Cells that touch only at a corner do not join.

Write the function `minFill(n, m, grid)` (in Python and C: `min_fill`) that returns that number.
