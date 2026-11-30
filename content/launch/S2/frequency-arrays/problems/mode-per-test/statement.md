Ghosh Sweets in Kolkata sells hundreds of kinds of sweets. Every kind has a code from `1` to `100000`. At the end of each day, the shop's computer has a list: the code of every sweet sold that day, one entry per sale.

Mr. Ghosh looks at many days of lists. For each day he asks one question: **which sweet was sold most often that day?**

Write the function `modeOf(a)`. It gets the codes of one day and returns the code that appears most often. If two or more codes share the top count, return the **smallest** of them. The code that reads every day and prints your answers is already written. It calls `modeOf` once per day.

There can be up to `10^4` days. A count array of `100001` boxes is made once, outside the function. Each day must start with every box at `0`, but clearing all `100001` boxes every day is too slow: **set back to `0` only the boxes that day used.**
