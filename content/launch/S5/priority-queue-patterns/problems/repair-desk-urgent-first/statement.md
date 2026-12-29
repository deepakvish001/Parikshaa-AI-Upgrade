Phones are numbered `1` to `n` in input order. Phone `j` arrives at minute `a[j]`, needs `d[j]` minutes and has **urgency** `u[j]` (bigger is more urgent). The repairer always works on the waiting phone that is **first** by:

1. **higher urgency**;
2. then **earlier arrival**;
3. then **smaller phone number**.

If a new phone comes before the one on the table, he **pauses** at once, returns it to the line with its remaining minutes, and starts the new one. A paused phone continues later. An arrival at the exact minute a repair ends is not a pause: that repair finishes first. He idles when nothing waits; at minute 0 the desk is free.

A phone's **waiting time** is finish minute − arrival − `d[j]`.

**For each day, print the phone numbers in finishing order, and on a second line the total waiting time and the number of pauses.**

There are `t` days. Write the function `runDesk(a, d, u)` (in Python and C: `run_desk`) for one day. Times go up to about `10^11` minutes, so playing minute by minute is far too slow, as is searching the whole line for every choice. The total waiting time can pass `2147483647`: use 64-bit integers.
