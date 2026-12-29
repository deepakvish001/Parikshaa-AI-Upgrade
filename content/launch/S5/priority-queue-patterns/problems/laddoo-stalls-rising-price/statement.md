There are `n` stalls, numbered from 1 to `n`. At stall `i` the first laddoo costs `a[i]` paise, and **every next one at that stall costs `d[i]` paise more**: `a[i]`, `a[i] + d[i]`, `a[i] + 2·d[i]`, and so on. `d[i] = 0` means a fixed price. No stall runs out. You may buy any number at any stall.

**Print the smallest total price of exactly `k` laddoos.**

Write the function `minCost(a, d, k)` (in Python and C: `min_cost`), which returns that total.

The total can pass `2147483647`: use a 64-bit number (`long long` in C++ and C, `long` in Java, `BigInt` or a careful sum in JavaScript).
