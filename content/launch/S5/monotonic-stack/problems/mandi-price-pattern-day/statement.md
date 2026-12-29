You are given daily prices `a[1], a[2], ..., a[n]`. Call day `k` a **settle day** if there are days `i < j < k` with

**`a[i] < a[k] < a[j]`**

So the price went up from a low (day `i`) to a peak (day `j`), then came down to day `k` but not as far as the low. Both signs are strict: a price **equal** to the low or the peak does not count.

For example, with prices `3 6 2 5 4`, day 4 is a settle day: `3 < 5 < 6`. Day 3 is not: `2` is below every earlier price.

**For each price list, print the first settle day (days count from 1), or `-1` if there is none.**

Write a function `firstSettleDay(a)` (in Python and C: `first_settle_day`). Use a **stack of possible peaks**: trying every earlier day as the peak, for every day, is too slow for `10^5` days.
