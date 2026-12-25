Two captains wait out a fog delay. The duty board shows `n` badge numbers `x_1 … x_n` in a row. They play on the numbers from position `l` to position `r` only.

They move in turns. In one move a captain picks one number `x` on those positions and a prime `p` that divides it, then picks `k ≥ 1` such that `p^k` also divides `x`, and replaces `x` by `x / p^k`. A captain who cannot move loses. Both play perfectly.

**For each query `(l, r)`, count the different first moves that let the starting captain win.** Two moves are different if the position, the prime or `k` differ. If the starting captain cannot win, the count is `0`. Every query starts from the original numbers.

Write the function `winningMoves(x, queries)` (in Python and C: `winning_moves`) that returns one count per query.
