A round flower bed has `n` pots in a circle: pot `n - 1` is next to pot `0`. Some pots still have a flower (`.`) and some are already empty (`#`).

Two friends take turns. On a turn a player picks a length `s` from the list of allowed lengths, and plucks the flowers of `s` **neighbouring pots that all still have flowers**. Those pots become empty. The player who cannot move loses.

A move is described by its first pot (going clockwise) and its length. **Count the moves that the first player can make now and be sure of winning.**

Write the function `countWinningMoves(ring, sizes)` (in Python and C: `count_winning_moves`).
