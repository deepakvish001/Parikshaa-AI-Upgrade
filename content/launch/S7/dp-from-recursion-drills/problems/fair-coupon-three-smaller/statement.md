Starting with one coupon `n`, find the most money you can get after all fees.

- A coupon with number `x` can always be cashed for `x` rupees.
- Or hand it in and pay a fee of `f` rupees to get three coupons with `floor(x / a)`, `floor(x / b)` and `floor(x / c)`.
- Each new coupon can again be cashed or traded the same way.
- A coupon with `0` is worth nothing.

**Return the most money.**

Write the function `bestCoupon(n, a, b, c, f)` (in Python and C: `best_coupon`).
