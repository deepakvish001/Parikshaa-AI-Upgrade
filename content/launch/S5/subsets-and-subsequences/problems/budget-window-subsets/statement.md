Every Diwali, Kapoor Sweets in Chandni Chowk packs gift orders for big companies. For each order the shop has `n` gift lots, numbered `0` to `n − 1`, and lot `i` has a price. The company's budget is a **window**: the total price must be at least `L` rupees and at most `R` rupees.

A **pick** is any set of lots: each lot is in it or not. An order must have **at least one lot**, so the pick with no lot does not count, even when `L = 0`. Two lots with the same price are still two different lots.

You get `t` orders. **For each order, print how many non-empty picks have a total price `s` with `L ≤ s ≤ R`.** Both ends of the window count. If no pick fits, print `0`.

Write it as a recursive function `countWindow(prices, i, total, low, high)` (in Python and C: `count_window`). Lots `0` to `i − 1` are already decided and `total` is the price of the ones taken. The function returns how many ways to decide lots `i` to `n − 1` end with a total inside the window. For each lot it has two choices, skip or take, so it calls itself twice. This count still includes the pick that takes nothing; think about which total that pick has.

Prices go up to `10^9`, so a total can pass `2^31`. Use a 64-bit number for the total (`long long` in C++ and C, `long` in Java).
