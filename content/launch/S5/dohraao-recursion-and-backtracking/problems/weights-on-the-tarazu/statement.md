Lalit bhaiya runs a small kirana shop in Indore. He still weighs dal on an old **tarazu**, a balance with two pans. He has `n` iron weights, and weight `i` is `w_i` grams. Two weights can have the same grams, but they are still two different weights.

A customer asks for exactly `x` grams of dal. The dal always goes on the **left pan**. Then each weight goes to one of three places:

- on the **right pan**;
- on the **left pan**, next to the dal;
- or it stays in the **box**.

The tarazu balances when the two pans hold the same grams:

`x + (weights on the left pan) = (weights on the right pan)`

For example, with weights of 100 g and 200 g, Lalit bhaiya can measure 100 g of dal in two ways: the 100 g weight alone on the right pan, or the 200 g weight on the right pan and the 100 g weight next to the dal.

Two ways are **different** if at least one weight is in a different place.

**Print the number of ways to place the weights so that `x` grams of dal balance.** If there is no way, print `0`.

Write a function `countWays(w, x)` (in Python and C: `count_ways`) that returns this number.

There can be up to 24 weights, so there are up to `3^24 ≈ 2.8 · 10^11` placings. The answer can pass `2^31`: use a 64-bit integer for it (`long long` in C++ and C, `long` in Java).
