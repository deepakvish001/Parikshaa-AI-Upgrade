The canteen gave you `n` coupons. Coupon `i` is worth `v[i]` rupees. To pay a bill you hand over some of your coupons, and their values must add up to **exactly** the bill. No change is given.

The cashier calls a bill **clear** if exactly one set of coupons can pay it. Coupons are different pieces of paper: two coupons of the same value are two different coupons, so using one or the other gives two different sets.

**Count the clear bills.** Only bills of at least 1 rupee count.

Write the function `clearBills(v)` (in Python and C: `clear_bills`) that returns this count.
