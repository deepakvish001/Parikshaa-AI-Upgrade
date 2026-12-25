`n` bags ride on a luggage belt one behind another, and bag `i` weighs `w_i` kilos. A **stretch** is a block of one or more bags that are next to each other.

A handler calls a stretch **calm** if, after setting aside **at most one** of its bags, the heaviest remaining bag is at most `d` kilos heavier than the lightest remaining one. Every stretch of one or two bags is calm.

**Count the calm stretches.** Two stretches are different if they start or end at different positions.

Write the function `countCalm(n, d, w)` (in Python and C: `count_calm`) that returns the count.
