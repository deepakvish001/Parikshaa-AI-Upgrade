A scout troop has to cover a jungle route of `n` stretches. Stretch `i` takes `a[i]` minutes on foot.

The troop has at most `d` days. The stretches must be covered **in order**, and every day the troop covers some of the next stretches, each one fully on that day.

A forest elephant helps: **on each day, one stretch of that day may be covered on its back**, and then it needs no walking at all. The other stretches of that day are walked. The troop chooses which stretch to ride.

The scout master wants no day to be too tiring. **Find the smallest number `T` such that the whole route can be finished in at most `d` days with at most `T` minutes of walking on every day.**

Write the function `minLimit(n, d, a)` (in Python and C: `min_limit`) that returns `T`.
