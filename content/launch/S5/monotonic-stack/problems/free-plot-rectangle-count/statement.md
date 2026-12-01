The gram panchayat of Rampur owns an empty plot, drawn on a map as a grid of `n` rows and `m` columns. Each cell is either free (`.`) or blocked (`#`) by a tree, a rock or the old well.

Farmers can put up a small storage shed anywhere on the plot, as long as the shed is a **rectangle of whole cells, with sides along the grid lines, and every cell under it is free**. Before the meeting, the sarpanch wants to know how much choice there is.

**Print the number of different shed sites: rectangles of whole cells that are entirely free.**

A single free cell is a site. Two sites are different if at least one of their four sides is different, even when one lies inside the other. If every cell is blocked, print 0.

Write the function `countSites(grid, n, m)` (in Python and C: `count_sites`) that returns this number. Checking every rectangle is far too slow for a plot of `4 · 10^5` cells; build a histogram for each row and use a stack. The count can reach about `8 · 10^10`, so use 64-bit integers.
