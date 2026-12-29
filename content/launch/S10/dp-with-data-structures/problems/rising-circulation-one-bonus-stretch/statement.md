Add `d` to one stretch of days, at most once, to make the longest rising selection of days.

- You have the sales of `n` days: `a[1], a[2], ..., a[n]`.
- You may **once** add `d` to every day of one unbroken stretch. `d` is given and may be negative. You may also change nothing.
- Then you pick some days, in calendar order, whose sales are **strictly increasing**.

**Find the largest number of days that can be picked.**

Write the function `longestRise(n, d, a)` (in Python and C: `longest_rise`).
