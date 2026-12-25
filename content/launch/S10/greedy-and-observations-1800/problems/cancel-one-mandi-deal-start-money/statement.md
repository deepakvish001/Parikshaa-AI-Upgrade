Kamla sells vegetables and has `n` deals to do in the mandi today, one after another, **in any order she likes**.

She may start deal `i` only if she has at least `need[i]` rupees in her purse at that moment. When the deal is over, the money in her purse has changed by `gain[i]` rupees. A negative `gain[i]` is a loss. A loss is never larger than `need[i]`, so the purse never goes below zero.

She may **cancel at most one deal**. All other deals must be done.

**Find the smallest amount of money she must carry at the start, so that she can finish her day.**

Write the function `leastStart(need, gain)` (in Python and C: `least_start`).
