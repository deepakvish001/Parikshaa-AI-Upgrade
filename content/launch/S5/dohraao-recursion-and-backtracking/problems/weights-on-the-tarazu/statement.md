Count the ways to place weights so that `x` grams of dal balance on a two-pan scale.

There are `n` weights, weight `i` being `w_i` grams; equal weights are still different. The dal is on the **left pan**. Each weight goes on the **right pan**, on the **left pan** next to the dal, or stays in the **box**. The scale balances when

`x + (weights on the left pan) = (weights on the right pan)`

For example, with 100 g and 200 g, 100 g of dal can be measured two ways: 100 g alone on the right, or 200 g right and 100 g with the dal. Ways differ if at least one weight is elsewhere.

**Print the number of ways**, or `0` if none.

Write `countWays(w, x)` (in Python and C: `count_ways`).

Up to 24 weights give `3^24 ≈ 2.8 · 10^11` placings. The answer can pass `2^31`: use a 64-bit integer (`long long` in C++ and C, `long` in Java).
