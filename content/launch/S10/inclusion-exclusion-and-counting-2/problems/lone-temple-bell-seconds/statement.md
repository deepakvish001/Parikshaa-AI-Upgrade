Among the seconds `1, 2, ..., T`, count those at which exactly one of `k` bells rings.

Bell `i` rings at every second that is a multiple of `period[i]`: at `period[i]`, then `2 * period[i]`, and so on. All periods are different.

A second with no bell, or with two or more bells, does not count. **Return the count.**

Write the function `soloSeconds(T, period)` (in Python and C: `solo_seconds`).
