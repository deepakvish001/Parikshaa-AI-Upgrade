Move a date ring exactly `d` days forward in the fewest minutes, using two cranks at once.

- One turn of the first crank moves the ring by `a` days, one of the second by `b` days.
- Each crank can turn **forward or backward**. One turn takes one minute.
- Two helpers work **at the same time**, one on each crank.
- With `x` net turns of the first and `y` of the second (negative is backward), `a·x + b·y = d` and the job takes `max(|x|, |y|)` minutes.

**Find the least number of minutes, or `-1` if the ring can never move by exactly `d` days.**

Write the function `leastMinutes(a, b, d)` (in Python and C: `least_minutes`). There are several independent cases.
