Keep a street's electricity bills as usage is added.

- `n` houses; house `i` pays `rate[i]` rupees per unit, and the rate never changes. All meters start at zero.

There are `q` messages:

- `1 l r x`: every house from `l` to `r` used `x` more units.
- `2 l r`: what is the **total bill in rupees** of houses `l` to `r` so far? A house's bill is its units times its own rate.

**Answer every message of type 2.** Write the function `streetBills(n, rate, ops)` (in Python and C: `street_bills`) that returns the totals in order.
