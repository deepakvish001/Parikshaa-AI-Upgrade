A village is building a bridge. There are `n` jobs, and job `i` takes `d[i]` days. There are `m` waiting rules: rule `j` says that job `b[j]` can start only after job `a[j]` is complete. The rules never form a circle.

There are enough workers, so any number of jobs can run at the same time. A job can start on the very day its last waiting job ends. The work starts at time `0`.

**Find the smallest number of days in which all `n` jobs can be complete.**

Write the function `finishDay(d, a, b)` (in Python and C: `finish_day`) that returns this number. The jobs are numbered from `1`.
