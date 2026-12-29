Find the most days that can be kept so that every height rises a little over the one before.

- A seedling was measured on `n` days: heights `h[i]`, in order.
- Keep some days in the same order. They need not be next to each other.
- Every kept height must be **higher than the one before it, but by at most `d`**.
- One day alone is always allowed.

**Return the largest number of days.**

Write the function `longestGrowth(n, d, h)` (in Python and C: `longest_growth`).
