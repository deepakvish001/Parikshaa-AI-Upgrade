The old tower calendar has a date ring that two helpers turn. One full turn of the first crank moves the ring by `a` days, and one turn of the second crank moves it by `b` days. Each crank can be turned **forward or backward**. The ring must end exactly `d` days ahead of where it started.

One turn takes one minute. The helpers work **at the same time**, each on one crank, so the job takes as long as the busier helper needs. If the first crank makes `x` net turns and the second `y` (negative means backward), then `a·x + b·y = d` and the job takes `max(|x|, |y|)` minutes.

**Find the least number of minutes, or `-1` if the ring can never move by exactly `d` days.**

Write the function `leastMinutes(a, b, d)` (in Python and C: `least_minutes`). There are several independent cases.
