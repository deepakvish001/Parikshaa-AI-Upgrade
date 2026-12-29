**For each case, find the k-th smallest solution with whole numbers `x > 0` and `y > 0` of `x² - D·y² = s`**, where `s = 1` or `s = -1`.

- Solutions are ordered by `x`.
- Print `x` and `y` modulo `1000000007` (the remainder after division), since they can be huge.
- If there is no solution at all, print `-1`. If there is at least one, there are infinitely many.

The story behind it: `D` square plots of `y` rows of `y` saplings are moved into one square of `x` by `x`, which needs `s` saplings more or less: `x · x - D · y · y = s`.

Write the function `farmPlots(D, s, k)` (in Python and C: `farm_plots`) that returns `x` and `y` modulo `1000000007`, or `-1` for both.
