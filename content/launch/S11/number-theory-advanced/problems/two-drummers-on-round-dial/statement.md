A music school has a round dial with `m` marks, numbered `0` to `m - 1`. Two drummers each have a pointer on it. Both pointers start at mark `0`.

On every beat, the first pointer moves `a` marks forward and the second moves `b` marks forward. After mark `m - 1` comes mark `0` again.

The first drummer is **behind** on a beat if, after that beat's move, the number of his mark is **strictly smaller** than the number of the second drummer's mark.

**For each of `t` dials, count the beats among the first `n` beats on which the first drummer is behind.**

Write the function `countBehind(n, m, a, b)` (in Python and C: `count_behind`) that answers one dial.
