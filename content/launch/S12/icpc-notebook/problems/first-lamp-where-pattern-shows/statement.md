A harbour signal mast has 30 lamps, all off. Along the pier stand `n` switches, numbered `1` to `n`. Pressing switch `i` flips the lamps given by the set bits of `a[i]`.

A keeper gets a job `(l, x)`. She starts at switch `l` and walks towards higher numbers. She may press any of the switches she has passed, each at most once. In the end exactly the lamps in the set bits of `x` must be on.

**For every job, find the smallest number of switches she has to pass (switch `l` counts as the first), or `-1` if it cannot be done.** Every job starts with all lamps off.

Write the function `lampsNeeded(a, jobs)` (in Python and C: `lamps_needed`) that returns one answer for each job.
