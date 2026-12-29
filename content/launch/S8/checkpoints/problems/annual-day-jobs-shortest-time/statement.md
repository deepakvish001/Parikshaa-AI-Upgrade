Find the fewest minutes to finish all jobs when some jobs must wait for others.

There are `n` jobs, and job `i` takes `time[i]` minutes. There are `m` rules of the form `a b`: job `b` can start only after job `a` is finished. Any number of jobs can run at the same time.

**Return the fewest minutes in which all jobs can be finished.** If the rules go round in a circle, some jobs can never start, and the answer is `-1`.

Write the function `readyTime(n, time, rules)` (in Python and C: `ready_time`) that returns the minutes or `-1`.
