**Find the smallest number of moves for a cart to get from `S` to `T` on a grid, or `-1` if it cannot.**

The grid has `R` rows and `C` columns. A cell is free (`.`), a wall (`#`), the start (`S`) or the target (`T`).

The cart may face any of the four directions at the start. In each move it may first turn, then goes one cell forward:

- **straight** costs nothing;
- a **right** turn costs nothing;
- a **left** turn uses one of `K` left-turn tokens.

It can never turn back, leave the grid or enter a wall. The first move may go in any direction and uses no token.

Write the function `fewestMoves(grid, K)` (in Python and C: `fewest_moves`).
