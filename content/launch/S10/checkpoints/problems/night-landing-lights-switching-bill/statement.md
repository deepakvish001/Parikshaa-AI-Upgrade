Find the smallest bill for keeping the lamps on for all landings.

- `n` planes land, all between `18:00` in the evening and `05:59` the next morning. Each time is `HH:MM`, in **no** particular order.
- For a plane landing at minute `T`, the lamps must be on for the whole `d` minutes starting at `T`.
- Lamps are off before the night and must be off at the end.
- Lamps on cost `1` rupee per minute. Each switch from off to on costs `w` rupees more. They may stay on even when not needed.

**Find the smallest total bill for the night.**

Write the function `cheapestNight(times, d, w)` (in Python and C: `cheapest_night`) that returns it.
