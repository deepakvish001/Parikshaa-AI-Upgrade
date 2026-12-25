After heavy rain a town is drawn as a grid of `r` rows and `c` columns. `W` is a waterlogged cell and `.` is a dry one. A tanker starts in the top-left cell and must reach the bottom-right cell. It moves to a cell that shares a side, and it can never enter a `W` cell.

The **gap** of a dry cell is the smallest number of side steps from it to any `W` cell, counted as if every cell could be crossed. The **safety** of a route is the smallest gap among all cells on it, including both ends.

The driver wants the largest safety possible. Among routes with that safety, he wants the fewest moves.

**Find that safety and that number of moves. If there is no dry route at all, return -1 for both.**

Write the function `safestRoute(grid)` (in Python and C: `safest_route`).
