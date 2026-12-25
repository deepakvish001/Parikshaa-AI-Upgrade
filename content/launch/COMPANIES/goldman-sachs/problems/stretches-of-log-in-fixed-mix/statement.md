An auditor reads a payment log. It is a string `s` of the letters `B` (buy), `S` (sell) and `R` (refund), one letter for each transaction.

A **stretch** is a non-empty block of neighbouring letters. The auditor calls a stretch healthy when its counts of `B`, `S` and `R` are in the ratio `x : y : z`. That means there is a positive number `t` (it need not be whole) such that the counts are exactly `t·x`, `t·y` and `t·z`. So with `x = 2`, `y = 2`, `z = 2`, a stretch with one of each letter is healthy.

**Count the healthy stretches.** Two stretches are different if they start or end at different places.

Write the function `countStretches(s, x, y, z)` (in Python and C: `count_stretches`) that returns the count.
