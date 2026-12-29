Count the ways to add or take out each amount, in order, so that the pouch stays within limits and ends at `t`.

A pouch starts empty. There are `n` envelopes in a fixed order, and envelope `i` is marked `w[i]` rupees. On day `i` you do exactly one of two things: **put** `w[i]` rupees into the pouch, or **take** `w[i]` rupees out of it.

The pouch can never hold less than `0` or more than `c` rupees, not even for one day. Two ways are different if some day has a different choice.

**Return the number of ways in which the pouch holds exactly `t` rupees after the last day, modulo `1000000007`.**

Write the function `pouchWays(n, c, t, w)` (in Python and C: `pouch_ways`) that returns it.
