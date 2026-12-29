Choose days off for the largest total joy, with a limit on days off in every window.

There are `n` days. A day off on day `i` gives `joy[i]` points, and all other days give nothing.

In **every stretch of `w` days in a row**, there may be **at most `r` days off**. The rule holds for every such stretch, not just for blocks `1..w`, `w+1..2w` and so on.

**Return the largest total joy.**

Write the function `bestBreaks(n, w, r, joy)` (in Python and C: `best_breaks`) that returns it.
