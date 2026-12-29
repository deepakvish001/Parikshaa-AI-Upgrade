Use `k` halving coupons on your bills so that the total to pay is as small as possible.

There are `n` bills `a[1]` to `a[n]` rupees. One coupon halves **one bill**, rounding down: 30 becomes 15, 7 becomes 3. Coupons can **stack** on a bill: 30 becomes 15 and then 7. A bill of 0 stays 0. You need not use every coupon.

There are `t` families. **For each, print the smallest total to pay.**

Write `leastTotal(prices, k)` (in Python and C: `least_total`). A family can have up to `10^5` bills and `10^5` coupons.
