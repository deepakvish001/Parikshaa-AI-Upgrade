A cold storage in Agra keeps potatoes just above freezing. A sensor writes the temperature many times a day, in tenths of a degree: `25` means 2.5 degrees, `0` means exactly 0 degrees, and `-3` means 0.3 degrees **below** zero. If the temperature drops below zero, the potatoes start to freeze, so the manager wants to know when it happened first.

You get the readings of `t` days. **For each day, print the position of the first negative reading, or `0` if that day had no negative reading.**

Write the function `firstNegative(a)`. It gets the array `a` of one day's readings in time order and returns the 1-based position of the first reading below 0, or 0 if there is none. The program around it reads the input, calls your function once for each day and prints each answer on its own line.

A reading of exactly 0 is **not** negative. Positions count from 1, so the answer 0 can never be a real position.
