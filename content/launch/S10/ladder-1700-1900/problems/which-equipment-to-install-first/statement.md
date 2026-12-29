Choose the order of installing `n` kinds of equipment so that the total loss on waiting contracts is smallest.

Installing kind `i` takes `t[i]` days. One kind is installed at a time, with no break.

`m` contracts are waiting. Contract `j` needs a set of kinds, and can start only when **all** of them are installed. Until then it costs `p[j]` rupees for every day, counted from the start of the work. So if it can start at the end of day `d`, it costs `p[j] · d` rupees.

**Return the smallest total loss.**

Write the function `minLoss(t, contracts)` (in Python and C: `min_loss`).
