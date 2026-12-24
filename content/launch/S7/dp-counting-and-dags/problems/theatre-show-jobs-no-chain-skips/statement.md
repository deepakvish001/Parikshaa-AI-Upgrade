A theatre is getting a new show ready: sets, costumes, lights and more. There are `n` jobs. Job `i` takes `d[i]` days. There are `m` waiting rules: job `b[j]` can start only after job `a[j]` is complete. The rules never form a circle, and any number of jobs can run at once.

A **chain** is a list of jobs in which each next job waits directly for the one before. Its length is the total days of its jobs. The longest chains decide when the show can open.

The director has one extra helper team and wants to watch the jobs that matter in every case. **Find all jobs that lie on every longest chain.**

Write the function `mustJobs(d, a, b)` (in Python and C: `must_jobs`) that returns these job numbers in increasing order. Jobs are numbered from `1`.
