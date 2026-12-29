You are given two lists of free time slots, Meera's and Kabir's. Print all the time slots in which **both** are free.

A slot is two numbers `l` and `r`: the person is free from minute `l` up to minute `r`. Minute `l` is included, and the slot is over the moment minute `r` starts. Each list is **clean**: it is in time order, and slots of one person never overlap or touch (there is a gap of at least 1 minute).

A common slot must have at least 1 minute. If Meera's slot ends at minute 5 and Kabir's starts at minute 5, they have no common time there.

**For each Sunday, print the number of common slots `k`, then `k` lines `lo hi` in time order**: both are free from minute `lo` up to minute `hi`. If there is no common time, print only `0`.

Write the function `commonSlots(a, b)` (in Python and C: `common_slots`) that returns the common slots of Meera's list `a` and Kabir's list `b`. The lists can be long, so checking every slot of one against every slot of the other is too slow.
