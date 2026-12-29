Count the bills of at least 1 rupee that exactly one set of your coupons can pay.

- There are `n` coupons. Coupon `i` is worth `v[i]` rupees.
- A bill is paid with coupons adding up to **exactly** the bill. No change is given.
- A bill is **clear** if exactly one set of coupons can pay it.
- Two coupons of the same value are different coupons, so using one or the other gives two different sets.

**Return the number of clear bills.**

Write the function `clearBills(v)` (in Python and C: `clear_bills`) that returns this count.
