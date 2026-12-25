A dry dock has to finish `n` repair jobs on a ship, **exactly one job a day**. There are `m` rules of the form "job `a` must be done before job `b`". The yard manager may pick any order that obeys every rule.

The ship owner wants to know which jobs have a **certain day**: a job is certain if it falls on the same day in **every** allowed order. **Find all certain jobs, listed from the earliest day to the latest.** If the rules allow no order at all, say so.

Write the function `certainJobs(n, rules)` (in Python and C: `certain_jobs`) that returns these jobs.
