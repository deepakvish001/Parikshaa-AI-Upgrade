**Find all certain jobs, listed from the earliest day to the latest.** If the rules allow no order at all, say so.

- There are `n` jobs, done **exactly one a day**.
- There are `m` rules of the form "job `a` must be done before job `b`". Any order that obeys every rule is allowed.
- A job is **certain** if it falls on the same day in **every** allowed order.

Write the function `certainJobs(n, rules)` (in Python and C: `certain_jobs`) that returns these jobs.
