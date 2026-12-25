Meena the tailor has `n` stitching orders in the morning. Order `i` needs `t[i]` hours of her work. Its customer deducts `w[i]` rupees from the payment for **every hour** that passes until the order is finished.

For each order she picks one of two choices:

- **Stitch it herself.** She works on one order at a time, without breaks, in any order she likes, starting at hour 0. If order `i` is finished at hour `C`, she loses `w[i] · C` rupees.
- **Send it to another shop.** She pays a flat fee of `f[i]` rupees. It takes none of her time and there is no deduction.

**Find the smallest total money she loses** (deductions plus fees).

Write the function `minCost(n, t, w, f)` (in Python and C: `min_cost`) that returns this amount.
