**For each visitor `(x, k)`, find the prize: the `k`-th largest value of `x XOR c_i` over all coupons.**

- There are `n` coupons. Coupon `i` has a number `c_i`, and several coupons may carry the same number.
- With coupon `i`, the lucky number `x` wins `x XOR c_i` rupees.
- The prizes of **every coupon** are listed from the largest to the smallest, and the visitor gets the one at position `k`. Equal prizes take separate positions.
- No coupon is removed: every visitor sees the full box.

Write the function `kthPrizes(coupons, visitors)` (in Python and C: `kth_prizes`), where each visitor is a pair `(x, k)`.
