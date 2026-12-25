A chemist has `m` powders. Powder `j` weighs `b_j` grams and has the fineness `s_j`. There are also `n` empty jars. Jar `i` can hold `a_i` grams in total, and its opening has the width `t_i`.

All powders seep into all jars at the same time. In one minute at most `t_i · s_j` grams of powder `j` can go into jar `i`. So in `k` minutes at most `k · t_i · s_j` grams of powder `j` can go into jar `i`. This limit holds for every pair of a jar and a powder on its own. The chemist may slow down or stop the flow of any pair at any moment, so any smaller amount is possible too, whole or not. A jar can hold several powders, and a powder can be split over several jars.

**Find the smallest whole number of minutes `k` after which all of every powder can be in the jars.** If this is never possible, the answer is `-1`.

Write the function `leastMinutes(a, t, b, s)` (in Python and C: `least_minutes`) that returns `k` or `-1`.
