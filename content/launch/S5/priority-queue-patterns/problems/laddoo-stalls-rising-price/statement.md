It is Diwali week, and Neha has to buy `k` laddoos for her office party. The sweet market in Lucknow has `n` stalls, numbered from 1 to `n`, and all their laddoos are the same size and taste.

Each stall raises its price as its stock runs low. At stall `i`, the first laddoo costs `a[i]` paise, and **every next laddoo at that stall costs `d[i]` paise more than the one before it**. So stall `i` sells its laddoos for `a[i]`, `a[i] + d[i]`, `a[i] + 2·d[i]`, and so on. A stall with `d[i] = 0` keeps one price all day. Each stall has more laddoos than Neha could ever need.

Neha may buy any number of laddoos at any stall, in any order.

**Print the smallest total price, in paise, of exactly `k` laddoos.**

Write the function `minCost(a, d, k)` (in Python and C: `min_cost`), which returns that total.

The total can pass `2147483647`: use a 64-bit number (`long long` in C++ and C, `long` in Java, `BigInt` or a careful sum in JavaScript).
