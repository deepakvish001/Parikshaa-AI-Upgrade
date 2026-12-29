A bell first rings at minute `s`, and then again every `k` minutes: `s`, `s + k`, `s + 2k`, and so on, without end. It never rings before minute `s`.

**For each of `q` periods from minute `L` to minute `R`, both included, find how many times the bell rings in it.**

The **floor** of a division is the result rounded down to a whole number: the floor of `17 / 5` is `3`.

Write the function `countBells(s, k, L, R)` (in Python and C: `count_bells`) that returns the number of rings in one period.
