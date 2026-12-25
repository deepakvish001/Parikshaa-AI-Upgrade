A street has `n` houses. House `i` pays `rate[i]` rupees for one unit of power, and this rate never changes. At the start of the month all meters are at zero.

There are `q` messages:
- `1 l r x`: every house from `l` to `r` used `x` more units.
- `2 l r`: what is the **total bill in rupees** of the houses from `l` to `r` so far? The bill of a house is its units times its own rate.

**Answer every message of type 2.** Write the function `streetBills(n, rate, ops)` (in Python and C: `street_bills`) that returns the totals in order.
