A city has `n` traffic signals. In every cycle signal `i` turns green once, at a whole second `x[i]` from `0` to `K`. The engineers choose these seconds.

Each signal has its own costs: if signal `i` turns green at second `x`, the waiting cars there cost the city `cost[i][x]` rupees. These numbers follow no pattern: a later second may be cheaper or more expensive.

There are also `m` links. A link `i j d w` says that the cars that leave signal `i` need signal `j` to be green by second `x[i] + d`. If signal `j` turns green later than that, the city pays `w` rupees for every second of the delay. In other words, the link costs `w · max(0, x[j] - x[i] - d)`. If signal `j` is green in time, the link costs nothing.

The number `d` may be negative: then signal `j` should be green before signal `i`.

**Choose the seconds `x[1], ..., x[n]` so that the sum of all signal costs and all link costs is as small as possible, and print that sum.**

Write the function `cheapestTiming(n, K, cost, links)` (in Python and C: `cheapest_timing`) that returns the smallest sum.
