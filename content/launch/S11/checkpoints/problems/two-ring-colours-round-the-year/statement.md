Count the ways to give every bird a red or blue ring, modulo 1000000007.

- A year has `D` days, numbered `1` to `D`, and day `1` follows day `D`.
- `n` birds visit. Bird `i` stays from day `a` to day `b`, both included. If `b < a`, it covers days `a` to `D` and days `1` to `b`.
- Two birds that are **present on the same day, even one day, must get different colours**.

Birds are told apart, so swapping the colours of two birds gives another way. If no way exists, the answer is `0`.

Write the function `countRingings(n, D, a, b)` (in Python and C: `count_ringings`). **Return the number of ways modulo 1000000007.**
