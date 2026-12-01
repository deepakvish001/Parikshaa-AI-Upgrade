Sunita tai buys onions at the Lasalgaon mandi and writes down the price of every day: `a[1], a[2], ..., a[n]` rupees per quintal.

She calls day `k` a **settle day** if, before it, the price once went **up** from a low and then came **down** to day `k`, but **not as far as that low**. In numbers: there are days `i < j < k` with

**`a[i] < a[k] < a[j]`**

Day `i` is the old low, day `j` is the peak, and day `k` settles between them. Both signs are strict: a price **equal** to the low or to the peak does not count.

For example, with prices `3 6 2 5 4`, day 4 is a settle day: `3` (day 1) `< 5` (day 4) `< 6` (day 2). Day 3 is not: its price `2` is below every earlier price.

**For each price list, print the first settle day (days count from 1), or `-1` if there is none.**

Write a function `firstSettleDay(a)` (in Python and C: `first_settle_day`). Use a **stack of possible peaks**: trying every earlier day as the peak, for every day, is too slow for `10^5` days.
