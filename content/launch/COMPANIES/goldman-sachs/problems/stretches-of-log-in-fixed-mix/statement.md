You get a string `s` of the letters `B` (buy), `S` (sell) and `R` (refund). **Count the healthy stretches.**

- A **stretch** is a non-empty block of neighbouring letters.
- It is healthy when its counts of `B`, `S` and `R` are in the ratio `x : y : z`: there is a positive number `t` (it need not be whole) with counts exactly `t·x`, `t·y` and `t·z`.
- So with `x = 2`, `y = 2`, `z = 2`, a stretch with one of each letter is healthy.
- Two stretches are different if they start or end at different places.

Write the function `countStretches(s, x, y, z)` (in Python and C: `count_stretches`) that returns the count.
