A robot moves on a grid of `R` rows and `C` columns: `#` is a shelf, `.` is free floor, `S` is the start and `T` is the dock. **Find the fewest moves to reach the dock, or `-1` if it can never be reached.**

- The robot has a repeating list of `K` **gears**. Move number 1 uses `g1`, move 2 uses `g2`, and so on; after `gK` it starts again from `g1`.
- In one move it picks up, down, left or right and rolls **exactly** as many cells as the current gear says, in a straight line.
- A move is allowed only if **every** cell it rolls through, including the last one, is inside the grid and is not a shelf.
- The robot cannot stand still or skip a move.
- It reaches the dock only if a move **ends** on `T`; rolling over `T` is allowed but does not count.

Write the function `fewestMoves(grid, gears)` (in Python and C: `fewest_moves`).
