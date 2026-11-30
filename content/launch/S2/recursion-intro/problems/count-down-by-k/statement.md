The hostel water tank has `n` litres in it at 6 in the morning. Every hour the hostel uses `k` litres. Ramesh bhaiya, the caretaker, writes down the reading at the start of every hour, **as long as some water is left**: `n`, then `n − k`, then `n − 2k`, and so on. When the reading would be `0` or less, the tank is empty and he stops writing.

You get `t` days. For each day you get `n` and `k`. **Print the readings Ramesh bhaiya writes, on one line, separated by single spaces.**

Write it as a recursive function `countDown(n, k)` (in Python and C: `count_down`):

- the base case is `n ≤ 0`: the tank is empty, so nothing is written;
- otherwise write `n`, then call `countDown(n − k, k)` for the rest.

The tank can end at exactly `0` or the last subtraction can jump below `0`. In both cases `0` and negative numbers are never written.
