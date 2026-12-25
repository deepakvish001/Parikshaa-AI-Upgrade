A small airfield lights its runway only when it has to. Tonight `n` planes will land, all between `18:00` in the evening and `05:59` the next morning. Each landing time is written as `HH:MM`. The list is **not** in any order.

For a plane that lands at minute `T`, the lamps must be on for the whole `d` minutes that start at `T`. The lamps are off before the night begins and must be off at the end.

Lamps that are on cost `1` rupee for every minute. Every time they are switched from off to on, it costs `w` rupees more. The keeper may keep them on even when no plane needs them.

**Find the smallest total bill for the night.**

Write the function `cheapestNight(times, d, w)` (in Python and C: `cheapest_night`) that returns it.
