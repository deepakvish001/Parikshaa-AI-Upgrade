A round dial has `m` marks, numbered `0` to `m - 1`, and two pointers that both start at mark `0`. On every beat the first pointer moves `a` marks forward and the second `b` marks; after mark `m - 1` comes mark `0`.

**For each of `t` dials, count the beats among the first `n` beats on which the first drummer is behind.** The first drummer is **behind** on a beat if, after that beat's move, the number of his mark is **strictly smaller** than the number of the second one's mark.

Write the function `countBehind(n, m, a, b)` (in Python and C: `count_behind`) that answers one dial.
