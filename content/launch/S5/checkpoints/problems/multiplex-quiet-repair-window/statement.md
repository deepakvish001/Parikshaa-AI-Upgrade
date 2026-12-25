A multiplex in Pune has several screens and one main power line. The electrician can repair the line only when **no screen is busy**.

The day runs from minute `0` to minute `T`. There are `n` shows. A show that starts at minute `s` and ends at minute `e` keeps its screen busy from `s` to `e`, and then for `c` more minutes of cleaning. So it is busy from `s` to `e + c`. Shows on different screens may overlap.

**Find the length of the longest unbroken stretch inside the day when no screen is busy.** A stretch may start exactly when a busy time ends and may end exactly when one starts. If there is no free time, the answer is `0`.

Write the function `longestQuiet(T, c, shows)` (in Python and C: `longest_quiet`).
