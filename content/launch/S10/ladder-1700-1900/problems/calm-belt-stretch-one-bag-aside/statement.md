Count the blocks of neighbouring bags whose weights are close, if one bag may be ignored.

`n` bags are in a line, and bag `i` weighs `w_i` kilos. A **stretch** is a block of one or more bags next to each other.

A stretch is **calm** if, after setting aside **at most one** of its bags, the heaviest remaining bag is at most `d` kilos heavier than the lightest remaining one. Every stretch of one or two bags is calm.

**Return the number of calm stretches.** Two stretches are different if they start or end at different positions.

Write the function `countCalm(n, d, w)` (in Python and C: `count_calm`).
