A fair runs for `n` days. Joseph has worked out what a snack stall would earn on each day: `profit[i]` rupees, which is negative on a day when he would lose money.

He rents the stall for **one unbroken stretch of days** (at least one day). He also has one **banner** that he may put up on **at most one day inside his stretch**. On that day the value `profit[i]` counts **twice**, whether it is a profit or a loss. He does not have to use the banner.

**Find the largest total Joseph can get.**

Write the function `bestRun(profit)` (in Python and C: `best_run`) that returns this total.
