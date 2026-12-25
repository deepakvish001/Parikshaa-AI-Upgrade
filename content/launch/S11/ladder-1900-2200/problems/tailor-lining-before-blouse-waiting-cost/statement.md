A tailor has `n` stitching jobs. Job `i` takes `t[i]` minutes. Some jobs cannot start before another one is finished: if `p[i]` is not 0, job `p[i]` must be done first (a blouse needs its lining). Every job waits for at most one job, and `p[i] < i`.

The tailor works on one job at a time, without breaks, from minute 0. If job `i` is finished at minute `C`, the shop loses `w[i] · C` rupees in goodwill.

**Choose the order of work that respects all the rules and find the smallest total loss.**

Write the function `minWaiting(n, t, w, p)` (in Python and C: `min_waiting`) that returns this amount.
