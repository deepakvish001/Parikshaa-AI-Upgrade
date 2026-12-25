A mela stall has a box of `n` coupons. Coupon `i` has a number `c_i`, and several coupons may carry the same number. A visitor holding the lucky number `x` would win `x XOR c_i` rupees with coupon `i`.

The visitor does not get the best coupon. The stall keeper lists the prize of **every coupon** from the largest to the smallest, and the visitor gets the prize at position `k`. Equal prizes take separate positions.

**For each visitor, find the prize.** No coupon is removed: every visitor sees the full box.

Write the function `kthPrizes(coupons, visitors)` (in Python and C: `kth_prizes`), where each visitor is a pair `(x, k)`.
