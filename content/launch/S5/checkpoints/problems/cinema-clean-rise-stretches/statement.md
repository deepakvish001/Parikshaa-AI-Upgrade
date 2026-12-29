Count the stretches of two or more days whose first day sold the fewest tickets and last day the most.

You are given the tickets sold on each of `n` days. A stretch of **two or more days in a row** is a **clean rise** when both hold:

- the first day sold **strictly fewer** tickets than every other day in it;
- the last day sold **strictly more** tickets than every other day in it.

Days in between may go up and down.

**Return the number of clean rises.**

Write the function `cleanRises(sold)` (in Python and C: `clean_rises`).
