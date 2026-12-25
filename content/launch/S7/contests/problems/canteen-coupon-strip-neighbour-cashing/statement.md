You have a paper strip of `n` canteen coupons in a row. Each coupon has a small letter printed on it, so the strip is a string `s`.

The canteen has a list of `m` paying pairs. A pair is two letters **in order** and an amount. If two coupons are **next to each other right now**, and the left letter followed by the right letter is on the list, you may tear both out and take that amount. The two torn ends are then joined, so the coupons on either side become neighbours.

You may do this as many times as you like, and you may stop at any time. Coupons that stay on the strip are worth nothing.

**Find the largest total amount you can collect.**

Write the function `mostRupees(s, pairs)` (in Python and C: `most_rupees`) that returns it.
