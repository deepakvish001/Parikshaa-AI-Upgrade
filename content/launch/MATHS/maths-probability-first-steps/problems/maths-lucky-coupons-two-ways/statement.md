A shop keeps a festival box of `n` coupons, and `g` of them are **gift** coupons. A customer draws `k` times, one coupon at a time, and every coupon inside the box is equally likely each time. The shop owner is thinking about two rules:

- **Put back:** the coupon drawn is returned to the box before the next draw.
- **Keep:** the coupon drawn stays with the customer, so the box gets smaller.

**For each question `n g k j`, find the probability of drawing exactly `j` gift coupons in the `k` draws, under the put back rule and under the keep rule.** A coupon that is put back can be drawn (and counted) again.

Print each probability modulo `M = 998244353`: a fraction `p/q` is printed as `p · q⁻¹ mod M`, where `q⁻¹` is the number with `q · q⁻¹ mod M = 1`. Here `n < M`, so it always exists.

Write the function `couponChances(queries)` (in Python and C: `coupon_chances`) that returns the two values for each question.
