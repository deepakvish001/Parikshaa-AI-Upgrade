Find the longest unbroken stretch of the day when no screen is busy.

The day runs from minute `0` to minute `T`. There are `n` shows. A show from minute `s` to `e` keeps its screen busy from `s` to `e`, then `c` more minutes of cleaning: busy from `s` to `e + c`. Shows on different screens may overlap.

**Return the length of the longest stretch inside the day with no busy screen.** It may start exactly when a busy time ends and end exactly when one starts. If there is no free time, the answer is `0`.

Write the function `longestQuiet(T, c, shows)` (in Python and C: `longest_quiet`).
