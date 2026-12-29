For each query, count the first moves that let the starting player win a game on the numbers from position `l` to `r`.

The numbers are `x_1 … x_n`. Two players move in turns. In one move a player picks one number `x` on those positions and a prime `p` that divides it, then picks `k ≥ 1` such that `p^k` also divides `x`, and replaces `x` by `x / p^k`. A player who cannot move loses. Both play perfectly.

Two moves are different if the position, the prime or `k` differ. If the starting player cannot win, the count is `0`. Every query starts from the original numbers.

**Return one count per query `(l, r)`.**

Write the function `winningMoves(x, queries)` (in Python and C: `winning_moves`).
