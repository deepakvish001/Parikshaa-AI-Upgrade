A weather office has the highest temperature of `n` days in a row: `t[i]` on day `i`.

Take a level `v`. A stretch of days is a **heatwave at level `v`** if it has **at least `k` days**, and **at least two thirds** of its days have a temperature of `v` or more.

**Find the largest level `v` for which there is at least one heatwave.**

Write the function `heatLevel(n, k, t)` (in Python and C: `heat_level`) that returns this level.
