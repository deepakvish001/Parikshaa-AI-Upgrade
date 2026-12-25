A card magician in Jaipur has `n` cards. Card `i` has the number `a_i`, which may be negative. For his last trick he takes **exactly** `k` cards.

The trick works only when the sum `S` of the taken cards leaves the remainder `r` on division by `M`. That means `S - r` is divisible by `M`. (For example, with `M = 5` the sum `-3` leaves the remainder 2, because `-3 - 2 = -5`.)

The bigger the sum, the louder the applause. **Find the largest possible sum of exactly `k` cards for which the trick works.**

Write the function `bestTotal(a, k, M, r)` (in Python and C: `best_total`) that returns this sum, or tells that no choice of `k` cards works.
