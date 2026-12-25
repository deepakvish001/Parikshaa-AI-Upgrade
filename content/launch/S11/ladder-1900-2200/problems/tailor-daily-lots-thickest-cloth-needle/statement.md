A tailor shop has `n` orders in a fixed line. Order `i` has cloth of thickness `a[i]`. The tailor cuts the line into days: each day she takes the **next** orders of the line, at least `L` and at most `R` of them.

For one day she buys one needle that must cope with all cloth of that day. It costs as many rupees as the **largest** thickness among the orders of that day.

**Find the smallest total needle cost for stitching all orders.** If the line cannot be cut into days of legal size, the answer is `-1`.

Write the function `minCharge(n, L, R, a)` (in Python and C: `min_charge`) that returns this number.
