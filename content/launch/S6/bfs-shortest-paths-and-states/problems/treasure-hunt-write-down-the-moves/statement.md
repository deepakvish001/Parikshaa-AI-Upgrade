In a school treasure hunt the ground is a grid of `r` rows and `c` columns. `#` is a wall, `.` is open ground, `S` is where your team stands and `T` is the treasure. One move takes you to a side neighbour: `U` (up), `D` (down), `L` (left) or `R` (right). You cannot leave the grid or step on a wall.

Your team must write the moves on a slip of paper. **Write a shortest list of moves from `S` to `T`.** If there are several shortest lists, take the one that comes first in dictionary order, where `D < L < R < U`. If the treasure cannot be reached, the answer is `-1`.

Write the function `treasureMoves(grid)` (in Python and C: `treasure_moves`) that returns the string of moves, or `"-1"`.
