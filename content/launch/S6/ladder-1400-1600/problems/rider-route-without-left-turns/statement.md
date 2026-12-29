**Find the fewest moves from `S` to `D`. If it cannot be done, return -1.**

- A grid has `r` rows and `c` columns. `#` is a building, `.` road, `S` the start and `D` the customer's door.
- A move goes to a cell that shares a side.
- The first move can go in any of the four directions.
- After that, each move must go **straight** (the direction of the last move) or **turn right**. No left turns and no turning back.
- He cannot stop and face a new direction. He may visit a cell more than once.

Write `fewestMoves(grid)` (in Python and C: `fewest_moves`).
