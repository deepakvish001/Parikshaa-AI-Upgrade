**Find the number of dark islands, and the number of squares of the biggest dark island.**

- A sea chart is a grid of `R` rows and `C` columns. `.` is water, `#` is land, and `L` is land with a lighthouse.
- Two land squares are on the same island if you can go from one to the other through land, moving only up, down, left or right. Touching only at a corner does not join them.
- An island is **dark** if none of its squares has a lighthouse.

Write `darkIslands(grid)` (in Python and C: `dark_islands`) that returns these two numbers.
