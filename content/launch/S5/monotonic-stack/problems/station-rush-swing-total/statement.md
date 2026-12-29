You are given daily passenger counts `a[1], a[2], ..., a[n]`. The **swing** of a stretch of consecutive days `a[l..r]` (`l ≤ r`) is `max(a[l..r]) - min(a[l..r])`; one day has swing `0`.

**Print the sum of the swings of all stretches, modulo `10^9 + 7`.** The remainder is never negative.

For example, `3 1 2 4` has 10 stretches with swings `0 0 0 0`, `2 1 2`, `2 3` and `3`: the sum is `13`.

Write a function `totalSwing(a)` (in Python and C: `total_swing`). Do not visit the stretches one by one: there are about `5 · 10^9` for `10^5` days. Count for every day **how many stretches it is the maximum of** and **how many it is the minimum of**, with a stack of indices.
