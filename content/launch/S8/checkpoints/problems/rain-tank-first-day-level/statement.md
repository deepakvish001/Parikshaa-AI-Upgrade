For each asked level `x`, find the first day after which the running balance is at least `x`.

A tank is logged for `n` days. On day `i` the water changes by `change[i]` litres, which can be positive or negative. The **balance** is `0` before day 1, and after each day that day's change is added. It may go below zero.

Then come `q` questions, each a number `x`.

**For each question, return the first day after which the balance is at least `x`.** If there is no such day, the answer is `-1`.

Write the function `firstDays(change, asks)` (in Python and C: `first_days`) that returns the answers in the order of the questions.
