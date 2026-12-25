A blacksmith's shop is open from minute `0` to minute `T`. Once during this time he must close it for cleaning: one break of exactly `d` minutes, from a whole minute `t` to minute `t + d`, with `0 ≤ t` and `t + d ≤ T`.

There are `n` customers. Customer `i` can be on the street from minute `l[i]` to minute `r[i]`, and his horseshoes need `p[i]` minutes of work. He is **served** if, inside his own time on the street, there are `p[i]` minutes **in one piece** during which the shop is open. The smith can work for any number of customers at the same time.

**Choose `t` so that the most customers are served.** Print that number and the `t`. If several values of `t` serve equally many, take the smallest.

Write the function `bestBreak(n, T, d, l, r, p)` (in Python and C: `best_break`) that returns the number served and `t`.
