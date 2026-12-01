A housing society in Lucknow is planning its night-watch roster for the next `n` nights, numbered from 1 to `n`. A guard from the agency costs `c[i]` rupees on night `i`; the price changes with the day of the week and with festivals.

The secretary, Mrs. Siddiqui, has one rule: **no `k` nights in a row may be without a guard.** In other words, every block of `k` consecutive nights, such as nights `1..k`, `2..k + 1`, and so on, must have a guard on at least one of its nights. A guard can be booked on any night, and booking more guards than needed is allowed.

**Print the smallest total cost of a roster that follows the rule.**

Write the function `cheapestRoster(c, k)`, which returns that smallest total. In Python and C the name is `cheapest_roster`.
