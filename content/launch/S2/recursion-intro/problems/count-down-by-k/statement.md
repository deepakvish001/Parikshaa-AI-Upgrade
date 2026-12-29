You get `t` cases, each with `n` and `k`. A tank has `n` litres at 6 in the morning, and `k` litres are used every hour. **Print the readings `n`, then `n − k`, then `n − 2k`, and so on, while the reading is above `0`, on one line, separated by single spaces.**

Write it as a recursive function `countDown(n, k)` (in Python and C: `count_down`):

- the base case is `n ≤ 0`: the tank is empty, so nothing is written;
- otherwise write `n`, then call `countDown(n − k, k)` for the rest.

The tank can end at exactly `0` or the last subtraction can jump below `0`. In both cases `0` and negative numbers are never written.
