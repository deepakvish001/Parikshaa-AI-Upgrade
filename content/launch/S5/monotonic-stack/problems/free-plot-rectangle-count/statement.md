A plot is a grid of `n` rows and `m` columns; each cell is free (`.`) or blocked (`#`). A shed site is a **rectangle of whole cells, with sides on the grid lines, and every cell free**.

**Print the number of different shed sites.** A single free cell is a site. Two sites differ if any of their four sides differs, even if one lies inside the other. If every cell is blocked, print 0.

Write the function `countSites(grid, n, m)` (in Python and C: `count_sites`) that returns this number. Checking every rectangle is far too slow for `4 · 10^5` cells: build a histogram for each row and use a stack. The count can reach about `8 · 10^10`, so use 64-bit integers.
