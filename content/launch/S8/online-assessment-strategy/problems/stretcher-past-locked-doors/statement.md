A hospital floor is a grid of `r` rows and `c` columns. A ward boy must push a stretcher from `S` to `T`. In one move he goes up, down, left or right by one cell.

- `.` is a free cell.
- `#` is a wall. He cannot enter it.
- `D` is a locked door. He may force it open to enter, but the hospital hates that.

**First use as few locked doors as possible. Among all such routes, take the fewest moves.** Every `D` cell he enters counts as one forced door.

Write the function `stretcherRoute(grid)` (in Python and C: `stretcher_route`) that returns the number of doors and the number of moves. If `T` cannot be reached at all, print `-1`.
