Find the minutes a water drum stays empty, and the litres spilled.

The drum holds at most `C` litres. The day starts at minute `0` with a **full** drum and ends at minute `T`. Students take exactly `1` litre every minute while there is water. A minute with an empty drum is a **dry minute**, and that litre is not taken later.

There are `n` refills. Refill `i` is at minute `t[i]` and pours `v[i]` litres at once; water that does not fit **spills**. Refills are listed in no fixed order, and two may be at the same minute.

**Return the number of dry minutes and the litres spilled.**

Write the function `drumDay(C, T, n, t, v)` (in Python and C: `drum_day`).
