Neha is on a trip with an empty cash pouch and `n` envelopes on her planner, one for each day, in a fixed order. Envelope `i` is marked with `w[i]` rupees. On day `i` she must do exactly one of two things: **put** `w[i]` rupees into the pouch, or **take** `w[i]` rupees out of it.

The pouch can never hold less than `0` rupees or more than `c` rupees, not even for one day.

**In how many ways can she choose put or take for all days so that the pouch holds exactly `t` rupees after the last day?** Two ways are different if some day has a different choice. Give the count modulo `1000000007`.

Write the function `pouchWays(n, c, t, w)` (in Python and C: `pouch_ways`) that returns it.
