You are given voltage readings `v[1], v[2], ..., v[n]`, one per minute. A stretch of consecutive readings `l..r` (`l ≤ r`) is **steady** if

`max(v[l..r]) − min(v[l..r]) ≤ d`

A single reading is always steady.

**Print how many steady stretches there are.** Stretches that start or end at a different minute are different, even if their readings look the same.

Write the function `countSteady(v, d)` (in Python and C: `count_steady`) that returns this count. With `10^5` readings there are about `5 · 10^9` stretches: the count needs a 64-bit integer, and checking them one by one is too slow.
