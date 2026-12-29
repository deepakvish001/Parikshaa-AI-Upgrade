For each job, find the expected seconds needed to type lines `l` to `r` with no mistake in one run.

A letter has `n` lines. Line `i` takes `t_i` seconds, and is typed without a mistake with probability `a_i / 100`. Every attempt at every line is independent.

In the job `l r` the lines `l, l+1, ..., r` must be typed in order, **all without a mistake in one run**. A mistake is noticed only at the end of the line, so the `t_i` seconds are spent. Then you start again from line `l`.

**Return the expected number of seconds for each of `q` jobs,** modulo `998244353`. Each job starts fresh. The answer is a fraction `P/Q`; print `P · Q^(-1) mod 998244353`.

Write the function `typingTimes(t, a, jobs)` (in Python and C: `typing_times`) that returns one value per job.
