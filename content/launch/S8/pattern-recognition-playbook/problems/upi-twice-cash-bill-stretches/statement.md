A shop keeps one letter for each bill of the day, in order: `U` for UPI, `C` for cash, `K` for card. The string has length `n`.

The owner calls a stretch of **consecutive** bills **neat** if it has **at least one cash bill** and its number of UPI bills is **exactly twice** its number of cash bills. Card bills may be anywhere and do not matter.

**Count the neat stretches.** Two stretches are different if they start or end at different bills.

Write the function `ratioStretches(modes)` (in Python and C: `ratio_stretches`) that returns this count.
