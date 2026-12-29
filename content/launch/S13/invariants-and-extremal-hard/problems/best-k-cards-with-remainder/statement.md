**Find the largest sum of exactly `k` cards whose sum leaves the remainder `r` on division by `M`.** There are `n` cards, and card `i` has the number `a_i`, which may be negative.

A sum `S` is good when `S - r` is divisible by `M`. With `M = 5` the sum `-3` leaves the remainder 2, because `-3 - 2 = -5`.

Write `bestTotal(a, k, M, r)` (in Python and C: `best_total`) that returns this sum, or tells that no choice of `k` cards works.
