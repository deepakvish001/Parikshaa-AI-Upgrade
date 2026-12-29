**For each of `q` queries `L, R, c, k`, find the `k`-th smallest number among `v ^ c` for all integers `v` from `L` to `R`.** Here `^` is bitwise XOR.

In words: a raffle had tickets `L` to `R`, the ticket `v` was reprinted as `v ^ c`, and the printed numbers are sorted from smallest to largest.

Write the function `kthTickets(queries)` (in Python and C: `kth_tickets`). Return the answers in the same order.
