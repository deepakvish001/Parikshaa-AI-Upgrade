**Choose green seconds `x[1], ..., x[n]`, each from `0` to `K`, so that all signal costs plus all link costs are as small as possible, and print that sum.**

Signal `i` turning green at second `x` costs `cost[i][x]`. These numbers follow no pattern: a later second may be cheaper or dearer.

There are `m` links. A link `i j d w` wants signal `j` green by second `x[i] + d`. It costs `w` rupees for every second of delay, that is `w · max(0, x[j] - x[i] - d)`. In time, it costs nothing.

`d` may be negative: then `j` should be green before `i`.

Write `cheapestTiming(n, K, cost, links)` (in Python and C: `cheapest_timing`) that returns the smallest sum.
