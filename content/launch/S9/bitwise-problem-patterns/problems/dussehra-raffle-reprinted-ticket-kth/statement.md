At a Dussehra mela, a raffle had tickets numbered with every integer from `L` to `R`. Before the draw the organiser reprinted all of them: the ticket with number `v` now shows `v ^ c`, where `^` is the bitwise XOR and `c` is a secret code.

The prizes are given by the **printed** numbers, sorted from smallest to largest.

**For each of `q` raffles, given `L`, `R`, `c` and `k`, find the `k`-th smallest printed number.**

Write the function `kthTickets(queries)` (in Python and C: `kth_tickets`). Each query is `L, R, c, k`; return the answers in the same order.
