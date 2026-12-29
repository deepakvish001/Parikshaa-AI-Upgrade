**Write a shortest list of moves from `S` to `T`** in a grid of `r` rows and `c` columns. If the treasure `T` cannot be reached, the answer is `-1`.

- `#` is a wall, `.` is open ground.
- One move goes to a side neighbour: `U` (up), `D` (down), `L` (left) or `R` (right).
- You cannot leave the grid or step on a wall.
- If there are several shortest lists, take the one that comes first in dictionary order, where `D < L < R < U`.

Write `treasureMoves(grid)` (in Python and C: `treasure_moves`) that returns the string of moves, or `"-1"`.
