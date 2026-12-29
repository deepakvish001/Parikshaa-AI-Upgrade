Count the stretches that can be sorted by adjacent swaps with total effort at most `e`.

- There are `n` sacks. Sack `i` weighs `w[i]`.
- A **stretch** (neighbouring sacks) must be arranged so weights never go down from left to right.
- Only two neighbouring sacks may be swapped, when the left one is strictly heavier.
- **A swap costs effort equal to the weight of the lighter sack.**
- Every stretch is judged on its own, starting from the original row.

**Count the stretches that need total effort at most `e`.**

Write the function `cheapStretches(n, e, w)` (in Python and C: `cheap_stretches`) that returns this count.
