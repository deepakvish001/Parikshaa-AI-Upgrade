The mandi runs a day contest between trading teams. A team's score is the number of lots it has **closed**, and its **penalty** is the sum of the minutes at which it closed them. Team X ranks above team Y if X closed more lots, or the same number with a smaller penalty. Your rank is 1 plus the number of rivals that rank above you.

Your team has closed `s` lots with penalty `p`, and the clock shows minute `t`. There are `n` lots left. Lot `i` needs `d[i]` minutes, and your team works on one lot at a time. A lot closes at the minute its work ends, and it counts only if that minute is at most `e`.

The `m` rivals have finished. Rival `j` has `solved[j]` lots and penalty `pen[j]`.

**For each target rank `r`, find the smallest number of further lots your team must close to reach rank `r` or better.** You choose which lots and in what order. Print `-1` if it cannot be done. The targets are asked separately.

Write the function `lotsNeeded(s, p, t, e, d, solved, pen, targets)` (in Python and C: `lots_needed`) that returns one number for each target.
