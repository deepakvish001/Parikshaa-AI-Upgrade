**For every day, print its delay minus the delay of day 1:** `a_i - a_1`.

The delays are a train's lateness in minutes over `n` days. `0` means on time and a **negative** delay means early: `-3` is 3 minutes early. A positive answer means later than day 1, a negative one better. The answer for day 1 is always `0`.

Write the function `gapFromFirst(a)`. It gets the array `a` and returns a new array of the same size, where box `i` holds `a[i] - a[0]`. The surrounding program prints it on one line with single spaces.

There is at least 1 day. Answers can be negative, zero or positive.
