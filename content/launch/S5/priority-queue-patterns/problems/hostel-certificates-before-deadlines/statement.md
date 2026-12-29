There are `n` courses. Course `i` needs `d[i]` full days and must be **finished** on day `e[i]` or earlier. You study one at a time from day 1, without stopping a course midway: after `T` days, a course of `d` days takes days `T + 1` to `T + d`. Any order is allowed, courses can be skipped, and each counts once.

**For each summer, print the largest number of courses you can finish, and the fewest total study days among all plans with that many** (`0 0` if none can be finished).

Finishing exactly on day `e[i]` is in time; a course with `d[i] > e[i]` can never be finished.

There are `t` summers. Write the function `bestPlan(d, e)` (in Python and C: `best_plan`) that returns the two numbers for one summer. With up to `10^5` courses, trying every set, or a table over every count, is too slow.
