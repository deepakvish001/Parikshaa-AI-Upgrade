A sea chart is a grid of `R` rows and `C` columns. A `.` is water, a `#` is land, and an `L` is land with a lighthouse on it. Two land squares belong to the same island if you can go from one to the other through land, moving only up, down, left or right. Squares that touch only at a corner are not joined.

An island is **dark** if none of its squares has a lighthouse. **Find the number of dark islands, and the number of squares of the biggest dark island.**

Write the function `darkIslands(grid)` (in Python and C: `dark_islands`) that returns these two numbers.
