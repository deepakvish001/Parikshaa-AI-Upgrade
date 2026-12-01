At a school in Lucknow, Principal Verma wants a staff meeting where **every** teacher can come. The school day runs from minute `S` up to minute `E`. Each of the `k` teachers gives a list of busy periods for the day: classes, lab duty, bus duty. A busy period is two numbers `l` and `r`: the teacher is busy from minute `l` up to minute `r`, that is during minute `l` but not during minute `r`.

One teacher's list is in time order, and two periods of the same teacher never overlap (one can start exactly when the previous one ends). Periods of different teachers can overlap in any way. Some periods start before the school day or end after it, for example an early bus duty.

A **free window** is a stretch of time inside `[S, E)` when no teacher is busy. It must have at least 1 minute, and it must be as long as possible: it starts at `S` or when the last busy period before it ends, and it ends at `E` or when the next busy period starts.

**For each day, print all free windows in time order.** First print the number of windows `w`, then `w` lines with `a b`: everyone is free from minute `a` up to minute `b`. If there is no free window, print only `0`.

Write the function `freeWindows(S, E, busy)` (in Python and C: `free_windows`) that gets the busy periods of all teachers together and returns the free windows of one day. A day can have long periods over up to `10^6` minutes, so marking the minutes one by one is too slow.
