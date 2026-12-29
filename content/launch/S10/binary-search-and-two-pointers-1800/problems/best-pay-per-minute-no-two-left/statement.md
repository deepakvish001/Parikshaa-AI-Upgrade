Choose which sacks to carry so that the pay per minute is as large as possible.

- There are `n` sacks in a row. Sack `i` pays `w[i]` rupees and takes `t[i]` minutes.
- **Two neighbouring sacks cannot both be left behind.** At least one sack must be carried.
- The **rate** is total rupees divided by total minutes of the carried sacks.

**Find the best rate in paise per minute, rounded down.** That is, the largest whole number `r` such that some allowed choice has `100 × rupees ≥ r × minutes`.

Write the function `bestRate(n, w, t)` (in Python and C: `best_rate`) that returns `r`.
