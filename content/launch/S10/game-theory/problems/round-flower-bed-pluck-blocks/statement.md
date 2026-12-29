Count the winning moves in a block taking game on a circle of pots.

- `n` pots are in a circle: pot `n - 1` is next to pot `0`. Each has a flower (`.`) or is empty (`#`).
- Two players take turns. A turn picks a length `s` from the allowed list and plucks `s` **neighbouring pots that all still have flowers**. They become empty.
- The player who cannot move loses.

A move is its first pot (going clockwise) and its length. **Count the moves the first player can make now and be sure of winning.**

Write the function `countWinningMoves(ring, sizes)` (in Python and C: `count_winning_moves`).
