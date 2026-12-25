A temple bell must be struck exactly `n` more times. Two priests take turns. On a turn a priest strikes the bell between `1` and `k` times (not more than remain). The number `m` is unlucky: **nobody may strike exactly `m` times in one turn**. The priest who cannot strike loses. Both play as well as possible.

The same `k` and `m` are used on `q` different days, with a different `n` each day.

**For each day, find the smallest number of strikes with which the first priest can start and be sure of winning, or `0` if there is none.**

Write the function `smallestStrike(k, m, n)` (in Python and C: `smallest_strike`) for one day.
