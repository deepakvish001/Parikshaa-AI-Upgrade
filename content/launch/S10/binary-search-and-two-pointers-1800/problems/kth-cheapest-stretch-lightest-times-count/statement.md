Find the `k`-th smallest value of length times minimum over all stretches of neighbouring sacks.

- There are `n` sacks. Sack `i` weighs `w[i]`.
- A **job** is a stretch of neighbouring sacks. **Its charge is the number of its sacks multiplied by the weight of its lightest sack.**
- There are `n(n+1)/2` jobs. Sort all charges from smallest to largest, keeping repeats.

**Find the `k`-th charge in that list.**

Write the function `kthCharge(n, k, w)` (in Python and C: `kth_charge`) that returns it.
