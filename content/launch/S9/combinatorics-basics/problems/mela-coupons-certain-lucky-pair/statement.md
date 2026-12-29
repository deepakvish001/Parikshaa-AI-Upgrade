**Find two things about coupons numbered `1` to `n`, one of each.** Two different coupons make a **lucky pair** if the sum of their numbers is divisible by `m`. A set with no lucky pair is **dull**.

1. the smallest number of coupons you must pull blindfolded to be **certain** of holding a lucky pair. If even all `n` coupons have no lucky pair, this is `-1`;
2. the number of **different dull sets of the largest possible size**, modulo `1000000007`. Two sets differ if some coupon is in one and not in the other.

Write the function `couponDraw(n, m)` (in Python and C: `coupon_draw`) that returns these two numbers.
