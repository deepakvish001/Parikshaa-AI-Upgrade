Harpreet plants saplings in square plots. She has `D` equal square plots with `y` rows of `y` saplings in each. She wants to move all of them into **one** big square of `x` rows of `x` saplings, where the big square needs exactly `s` saplings more or less than she has: `x · x - D · y · y = s`. Here `s = 1` means one sapling short, so she buys one, and `s = -1` means one sapling is left over.

**For each case, find the k-th smallest solution with whole numbers `x > 0` and `y > 0` of `x² - D·y² = s`.** Solutions are ordered by `x`. The numbers can be huge, so print `x` and `y` modulo `1000000007` (the remainder after division). If there is no solution at all, print `-1`. If there is at least one, there are infinitely many.

Write the function `farmPlots(D, s, k)` (in Python and C: `farm_plots`) that returns `x` and `y` modulo `1000000007`, or `-1` for both.
