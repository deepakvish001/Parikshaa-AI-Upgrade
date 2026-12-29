**Count the neat stretches in a string of length `n`**, where each letter is one bill: `U` for UPI, `C` for cash, `K` for card.

A stretch of **consecutive** bills is **neat** if it has **at least one cash bill** and its number of UPI bills is **exactly twice** its number of cash bills. Card bills may be anywhere and do not matter.

Two stretches are different if they start or end at different bills.

Write the function `ratioStretches(modes)` (in Python and C: `ratio_stretches`) that returns this count.
