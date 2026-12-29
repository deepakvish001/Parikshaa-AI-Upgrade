Find the smallest number of days in which all `n` jobs can be complete.

- Job `i` takes `d[i]` days.
- There are `m` rules: job `b[j]` can start only after job `a[j]` is complete. The rules never form a circle.
- Any number of jobs can run at the same time.
- A job can start on the very day its last waiting job ends. Work starts at time `0`.

**Return that number of days.**

Write the function `finishDay(d, a, b)` (in Python and C: `finish_day`). Jobs are numbered from `1`.
