Find a shortest list of moves that changes `a` into `b`.

- There are `k` bins. Bin `i` holds `a[i]` kilos and must end at `b[i]`.
- One move: pick a bin, take **1 kilo from each of the other `k - 1` bins**, and put it all into the picked bin. Every other bin must still have at least 1 kilo.

**Return the picked bins of a shortest list.** If impossible, return only `-1`. Any shortest list is accepted.

Write the function `refillMoves(k, a, b)` (in Python and C: `refill_moves`) that returns the picked bins in order.
