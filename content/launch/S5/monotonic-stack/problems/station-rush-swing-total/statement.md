Iyer sir is the station master at Itarsi junction. For `n` days he has written down how many passengers crossed the foot bridge each day: `a[1], a[2], ..., a[n]`.

For a planning report, he looks at every **stretch** of consecutive days `a[l..r]` (with `l ≤ r`). The **swing** of a stretch is its busiest day minus its quietest day: `max(a[l..r]) - min(a[l..r])`. A stretch of one day has swing `0`.

**Print the sum of the swings of all stretches, modulo `10^9 + 7`.**

For example, the days `3 1 2 4` have 10 stretches. Their swings are `0 0 0 0` for the single days, `2 1 2` for the pairs, `2 3` for the triples and `3` for all four days: the sum is `13`.

The sum can be large, so print its remainder modulo `10^9 + 7`. The remainder is never negative.

Write a function `totalSwing(a)` (in Python and C: `total_swing`). Do not visit the stretches one by one: there are about `5 · 10^9` of them for `10^5` days. Instead, count for every day **how many stretches it is the maximum of** and **how many it is the minimum of**, with a stack of indices.
