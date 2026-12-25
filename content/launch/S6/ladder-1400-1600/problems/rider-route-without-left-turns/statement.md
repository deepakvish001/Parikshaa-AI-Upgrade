A delivery rider works in a colony drawn as a grid of `r` rows and `c` columns. `#` is a building, `.` is road, `S` is the shop where he starts and `D` is the customer's door.

One move takes him to a cell that shares a side with his cell. His first move can go in any of the four directions. After that, each move must go **straight** (the same direction as the last move) or **turn right**. He may never turn left and never turn back. He cannot stop and face a new direction. He may visit a cell more than once.

**Find the fewest moves from `S` to `D`. If it cannot be done, return -1.**

Write the function `fewestMoves(grid)` (in Python and C: `fewest_moves`).
