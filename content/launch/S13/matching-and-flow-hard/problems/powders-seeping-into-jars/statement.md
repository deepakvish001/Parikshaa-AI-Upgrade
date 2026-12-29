**Find the smallest whole number of minutes `k` after which all of every powder can be in the jars, or `-1`.** There are `m` powders and `n` empty jars. Powder `j` weighs `b_j` grams and has fineness `s_j`. Jar `i` holds at most `a_i` grams and its opening has width `t_i`.

All powders go into all jars at the same time. In `k` minutes at most `k · t_i · s_j` grams of powder `j` can go into jar `i` (`t_i · s_j` per minute). This limit holds for every jar–powder pair on its own.

Any pair's flow can be slowed or stopped at any moment, so any smaller amount is possible, whole or not. A jar can hold several powders, and a powder can be split over several jars.

Write `leastMinutes(a, t, b, s)` (in Python and C: `least_minutes`) that returns `k` or `-1`.
