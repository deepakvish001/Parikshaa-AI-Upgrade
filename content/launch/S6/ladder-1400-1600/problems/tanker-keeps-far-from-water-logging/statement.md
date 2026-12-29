**Find the largest possible safety of a route from the top-left cell to the bottom-right cell, and the fewest moves with that safety. If there is no dry route at all, return -1 for both.**

- The town is a grid of `r` rows and `c` columns. `W` is a waterlogged cell and `.` a dry one.
- A move goes to a cell that shares a side, never into a `W` cell.
- The **gap** of a dry cell is the smallest number of side steps from it to any `W` cell, counted as if every cell could be crossed.
- The **safety** of a route is the smallest gap among all cells on it, including both ends.

Write `safestRoute(grid)` (in Python and C: `safest_route`).
