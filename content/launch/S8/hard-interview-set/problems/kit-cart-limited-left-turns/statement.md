A sports complex is a grid of `R` rows and `C` columns. A cell is free (`.`), a wall (`#`), the cart's start (`S`) or the changing room (`T`).

A kit cart drives from `S` to `T`. It may face any of the four directions at the start. In each move it may first turn, then goes one cell forward:

- **straight** costs nothing;
- a **right** turn costs nothing;
- a **left** turn uses one of `K` left-turn tokens.

It can never turn back, leave the grid or enter a wall. The first move may go in any direction and uses no token.

**Find the smallest number of moves to reach `T`, or `-1` if it cannot.**

Write the function `fewestMoves(grid, K)` (in Python and C: `fewest_moves`).
