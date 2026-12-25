Exams are `n` days away, and Kabir wants to take some days off. A day off on day `i` gives him `joy[i]` points. All other days are study days and give nothing.

His father sets one rule: in **every stretch of `w` days in a row**, there may be **at most `r` days off**. The rule holds for every such stretch, not just for blocks `1..w`, `w+1..2w` and so on.

**Find the largest total joy Kabir can get.**

Write the function `bestBreaks(n, w, r, joy)` (in Python and C: `best_breaks`) that returns it.
