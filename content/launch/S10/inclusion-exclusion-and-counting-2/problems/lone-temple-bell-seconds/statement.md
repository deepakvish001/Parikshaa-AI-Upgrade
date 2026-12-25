A temple has `k` bells. Bell `i` rings at every second that is a multiple of `period[i]`: at second `period[i]`, then `2 * period[i]`, and so on. All periods are different. The priest wants to record the clear sound of one bell alone.

**Among the seconds `1, 2, ..., T`, count those at which exactly one bell rings.**

A second with no bell, or with two or more bells, does not count.

Write the function `soloSeconds(T, period)` (in Python and C: `solo_seconds`) that returns this count.
