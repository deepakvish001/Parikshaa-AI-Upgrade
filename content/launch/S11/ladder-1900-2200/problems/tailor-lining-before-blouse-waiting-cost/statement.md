There are `n` jobs, and job `i` takes `t[i]` minutes. **Choose an order of work that respects all the rules and find the smallest total loss.**

- If `p[i]` is not 0, job `p[i]` must be done before job `i` (a blouse needs its lining).
- Every job waits for at most one job, and `p[i] < i`.
- One job is worked on at a time, without breaks, from minute 0.
- If job `i` is finished at minute `C`, the loss is `w[i] · C` rupees.

Write the function `minWaiting(n, t, w, p)` (in Python and C: `min_waiting`) that returns this amount.
