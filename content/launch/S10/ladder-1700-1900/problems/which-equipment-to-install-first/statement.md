A new cargo terminal has `n` kinds of equipment to install: a scanner, a cold room, a crane and so on. Installing kind `i` takes `t[i]` days. The crew installs one kind at a time, with no break.

`m` airline contracts are waiting. Contract `j` needs a set of kinds. It can start only when **all** of its kinds are installed. Until then the terminal loses `p[j]` rupees for every day, counted from the start of the work.

So if contract `j` can start at the end of day `d`, it costs `p[j] · d` rupees. You choose the order of installation.

**Find the smallest total loss.**

Write the function `minLoss(t, contracts)` (in Python and C: `min_loss`) that returns it.
