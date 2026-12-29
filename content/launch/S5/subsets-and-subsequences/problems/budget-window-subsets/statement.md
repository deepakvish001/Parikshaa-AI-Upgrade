There are `n` gift lots, numbered `0` to `n − 1`, each with a price. A **pick** is any set of lots with **at least one lot**; two lots of equal price are still different.

**For each of `t` orders, print how many non-empty picks have a total price `s` with `L ≤ s ≤ R`** (`0` if none). The empty pick does not count, even when `L = 0`.

Write a recursive function `countWindow(prices, i, total, low, high)` (in Python and C: `count_window`). Lots `0` to `i − 1` are decided and `total` is the price taken. It returns how many ways of deciding lots `i` to `n − 1` end inside the window: skip or take, two calls. This count includes the pick that takes nothing; think about its total.

Prices go up to `10^9`, so a total can pass `2^31`: use a 64-bit number (`long long` in C++ and C, `long` in Java).
