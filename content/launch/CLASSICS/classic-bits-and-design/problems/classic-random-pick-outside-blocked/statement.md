A cricket club has `n` players numbered `0` to `n - 1`. `m` of them are resting and must never be drawn. The draw machine gives a random number `r` from `0` to `k - 1`, where `k = n - m`. Every free player must come out for exactly one `r`, so the draw is fair.

The club fixes the rule like this:
- If player `r` is not resting, the draw is `r`.
- If player `r` is resting, the draw is his **stand-in**. Sort the resting numbers that are below `k` in rising order. Sort the free numbers that are `k` or more in rising order. The first resting number gets the first free number as stand-in, the second gets the second, and so on. Both lists always have the same length.

**For each of the `q` random numbers, print the player who is drawn.**

Write the function `pickFree(n, blocked, rs)` (in Python and C: `pick_free`) that returns the drawn players in order.
