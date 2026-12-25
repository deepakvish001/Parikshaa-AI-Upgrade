A village weather station logs a rain water tank for `n` days. On day `i` the water in it changes by `change[i]` litres: rain adds water, so the number can be positive, and use takes water out, so it can be negative. The station counts the **balance**: it is `0` before day 1, and after each day that day's change is added. The balance may go below zero.

Then come `q` questions. Each question is a number `x`.

**For each question, find the first day after which the balance is at least `x`.** If there is no such day, the answer is `-1`.

Write the function `firstDays(change, asks)` (in Python and C: `first_days`) that returns the answers in the order of the questions.
