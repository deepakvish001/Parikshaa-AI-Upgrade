**For every job `(l, x)`, find the smallest number of switches that must be passed, or `-1` if it cannot be done.**

- There are 30 lamps, and `n` switches numbered `1` to `n`. Pressing switch `i` flips the lamps given by the set bits of `a[i]`.
- For a job you start at switch `l` and walk towards higher numbers. Switch `l` counts as the first.
- You may press any of the switches you have passed, each at most once.
- In the end exactly the lamps in the set bits of `x` must be on.
- Every job starts with all lamps off.

Write the function `lampsNeeded(a, jobs)` (in Python and C: `lamps_needed`) that returns one answer for each job.
