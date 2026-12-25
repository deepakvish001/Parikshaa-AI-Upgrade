The school has a water bell. It rings for the first time at minute `s`, and after that it rings again every `k` minutes: at minutes `s`, `s + k`, `s + 2k`, and so on, without end. It never rings before minute `s`.

A student writes down `q` free periods. A period runs from minute `L` to minute `R`, **both included**. **For each period, find how many times the bell rings in it.**

The **floor** of a division is the result rounded down to a whole number. For example, the floor of `17 / 5` is `3`.

Write the function `countBells(s, k, L, R)` (in Python and C: `count_bells`) that returns the number of rings in one period.
