Find all jobs that lie on every longest chain.

- There are `n` jobs. Job `i` takes `d[i]` days.
- There are `m` rules: job `b[j]` can start only after job `a[j]` is complete. No circles, and any number of jobs run at once.
- A **chain** is a list of jobs where each next one waits directly for the one before.
- Its length is the total days of its jobs.

**Return the job numbers on every longest chain, in increasing order.**

Write the function `mustJobs(d, a, b)` (in Python and C: `must_jobs`) that returns them. Jobs are numbered from `1`.
