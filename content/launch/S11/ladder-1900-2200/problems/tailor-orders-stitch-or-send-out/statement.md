There are `n` stitching orders in the morning; order `i` needs `t[i]` hours of work, and `w[i]` rupees are deducted for **every hour** that passes until it is finished. **Find the smallest total money lost** (deductions plus fees).

For each order pick one of two choices:

- **Stitch it yourself.** You work on one order at a time, without breaks, in any order you like, starting at hour 0. If order `i` is finished at hour `C`, you lose `w[i] · C` rupees.
- **Send it to another shop.** You pay a flat fee of `f[i]` rupees. It takes none of your time and there is no deduction.

Write the function `minCost(n, t, w, f)` (in Python and C: `min_cost`) that returns this amount.
