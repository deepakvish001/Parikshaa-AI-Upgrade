A sanctuary's year has `D` days, numbered `1` to `D`, and day `1` follows day `D` again. `n` migrant birds visit every year. Bird `i` stays from day `a` to day `b`, both included. If `b < a`, the stay runs over the new year: days `a` to `D` and days `1` to `b`.

Each bird gets a red or a blue leg ring. Two birds that are **present on the same day, even one day, must get different colours**.

**Count the ways to colour all the rings, modulo 1000000007.** Birds are told apart, so swapping the colours of two birds gives another way. If no way exists, the answer is `0`.

Write the function `countRingings(n, D, a, b)` (in Python and C: `count_ringings`).
