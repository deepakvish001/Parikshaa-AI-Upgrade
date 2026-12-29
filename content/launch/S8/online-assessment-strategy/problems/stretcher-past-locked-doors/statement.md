**Find the route from `S` to `T` that uses as few locked doors as possible and, among all such routes, takes the fewest moves.** The floor is a grid of `r` rows and `c` columns. One move goes up, down, left or right by one cell.

- `.` is a free cell.
- `#` is a wall. It cannot be entered.
- `D` is a locked door. It may be forced open to enter.

Every `D` cell entered counts as one forced door.

Write the function `stretcherRoute(grid)` (in Python and C: `stretcher_route`) that returns the number of doors and the number of moves. If `T` cannot be reached at all, print `-1`.
