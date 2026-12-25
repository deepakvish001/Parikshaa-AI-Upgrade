A school has `n` jobs to do before its annual day. Job `i` takes `time[i]` minutes. There are `m` rules of the form `a b`: job `b` can start only after job `a` is finished. There are enough volunteers, so any number of jobs can run at the same time.

**Find the fewest minutes in which all jobs can be finished.** If the rules go round in a circle, some jobs can never start, and the answer is `-1`.

Write the function `readyTime(n, time, rules)` (in Python and C: `ready_time`) that returns the minutes or `-1`.
