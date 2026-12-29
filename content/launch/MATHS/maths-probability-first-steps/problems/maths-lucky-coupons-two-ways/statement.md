A box has `n` coupons, `g` of them **gift** coupons. You draw `k` times, one coupon at a time, and every coupon inside the box is equally likely each time.

- **Put back:** the drawn coupon returns to the box before the next draw, so it can be drawn and counted again.
- **Keep:** the drawn coupon stays out, so the box gets smaller.

**For each question `n g k j`, find the probability of exactly `j` gift coupons in `k` draws, under the put back rule and under the keep rule.**

Print each modulo `M = 998244353`: a fraction `p/q` is `p · q⁻¹ mod M`, where `q⁻¹` is the number with `q · q⁻¹ mod M = 1`. Here `n < M`, so it always exists.

Write the function `couponChances(queries)` (in Python and C: `coupon_chances`) that returns the two values for each question.
