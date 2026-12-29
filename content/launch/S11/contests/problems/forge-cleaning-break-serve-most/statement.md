A shop is open from minute `0` to minute `T`. It must close once for exactly `d` minutes, from a whole minute `t` to minute `t + d`, with `0 ≤ t` and `t + d ≤ T`.

There are `n` customers. Customer `i` can be on the street from minute `l[i]` to minute `r[i]`, and needs `p[i]` minutes of work. They are **served** if, inside their own time on the street, there are `p[i]` minutes **in one piece** during which the shop is open. Any number of customers can be worked on at the same time.

**Choose `t` so that the most customers are served.** Print that number and the `t`. If several values of `t` serve equally many, take the smallest.

Write the function `bestBreak(n, T, d, l, r, p)` (in Python and C: `best_break`) that returns the number served and `t`.
