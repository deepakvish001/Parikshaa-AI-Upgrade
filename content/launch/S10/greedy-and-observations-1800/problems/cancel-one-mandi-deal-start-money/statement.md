Find the least starting money that lets you finish `n` deals in any order, skipping at most one.

You may start deal `i` only if your purse has at least `need[i]` rupees at that moment. When it ends, the money in the purse has changed by `gain[i]` rupees. A negative `gain[i]` is a loss. A loss is never larger than `need[i]`, so the purse never goes below zero.

The deals are done one after another, **in any order**. You may **cancel at most one deal**; all others must be done.

**Return the smallest amount of money to carry at the start.**

Write the function `leastStart(need, gain)` (in Python and C: `least_start`).
