You are given the busy periods of `k` teachers and a school day from minute `S` up to minute `E`. Print the times when **every** teacher is free.

A busy period is two numbers `l` and `r`: the teacher is busy during minute `l` and up to, but not during, minute `r`. One teacher's periods are in time order and never overlap (one can start exactly when the previous one ends). Periods of different teachers can overlap in any way. Some start before the school day or end after it.

A **free window** is a stretch inside `[S, E)` when no teacher is busy. It has at least 1 minute and is as long as possible.

**For each day, print the number of windows `w`, then `w` lines `a b` in time order**: everyone is free from minute `a` up to minute `b`. If there is no free window, print only `0`.

Write the function `freeWindows(S, E, busy)` (in Python and C: `free_windows`) that gets the busy periods of all teachers together and returns the free windows of one day. Periods can span up to `10^6` minutes, so marking the minutes one by one is too slow.
