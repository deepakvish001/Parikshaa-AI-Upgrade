A typist at the district court has a letter of `n` lines. Line `i` takes `t_i` seconds to type, and she types it without a mistake with probability `a_i / 100`. Every attempt at every line is independent.

The clerk gives her `q` jobs. In the job `l r` she must type the lines `l, l+1, ..., r` in order, **all without a mistake in one run**. A mistake is noticed only at the end of the line, so the `t_i` seconds are spent. Then she throws the sheet away and starts again from line `l`.

**For each job, find the expected number of seconds until it is done**, modulo `998244353`. Each job starts fresh. The answer is a fraction `P/Q`; print `P · Q^(-1) mod 998244353`.

Write the function `typingTimes(t, a, jobs)` (in Python and C: `typing_times`) that returns one value per job.
