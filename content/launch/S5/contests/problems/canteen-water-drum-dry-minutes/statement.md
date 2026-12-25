The canteen keeps drinking water in a drum that holds at most `C` litres. The day starts at minute `0` with a **full** drum and ends at minute `T`.

All day students take water, exactly `1` litre every minute, as long as the drum has water. A minute in which the drum is empty is a **dry minute**: nobody gets water, and that litre is not taken later.

The water man comes `n` times. Visit `i` is at minute `t[i]`, and he pours `v[i]` litres at once. Water that does not fit in the drum **spills** on the floor. The visits are written in the bill book in no fixed order, and two visits may be at the same minute.

**Find the number of dry minutes in the day, and the litres of water spilled.**

Write the function `drumDay(C, T, n, t, v)` (in Python and C: `drum_day`) that returns the two numbers.
