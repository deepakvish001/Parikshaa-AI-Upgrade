There are `n` diyas with timers. Diya `i` burns from moment `l[i]` to moment `r[i]`, that is, for `r[i] - l[i]` seconds. For the courtyard you will choose **exactly `k`** of them.

The courtyard is **bright** at a moment if **at least two** of the chosen diyas are burning then.

**Add up the total bright time, in seconds, over every possible choice of `k` diyas**, modulo `1000000007`. Diyas with the same times are still different diyas.

Write the function `totalBright(k, l, r)` (in Python and C: `total_bright`) that returns this sum.
