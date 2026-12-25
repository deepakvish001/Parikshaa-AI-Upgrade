After a flood, a village map is a grid of `n` rows and `m` columns. `L` is dry land and `.` is water. Two dry cells that share a side belong to the same **patch**. The map has **exactly two patches**.

The villagers can fill a water cell with soil, which makes it dry land. **Find the fewest water cells to fill so that the two patches become one.** Cells that touch only at a corner do not join.

Write the function `minFill(n, m, grid)` (in Python and C: `min_fill`) that returns that number.
