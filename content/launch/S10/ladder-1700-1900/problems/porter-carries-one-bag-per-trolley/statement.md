Find the smallest trolley load limit with which all the bags can leave.

`n` bags stand in a line, and bag `i` weighs `w_i` kilos. They leave **in this order** on **at most** `m` trolleys, so each trolley takes a block of neighbouring bags.

A porter walks beside every trolley and can carry **at most one bag of that trolley** in hand. That bag does not load the trolley. The porter chooses which one.

All trolleys have the same limit `C`: the weight on a trolley, without the porter's bag, may not be more than `C`.

**Return the smallest such `C`.**

Write the function `smallestLimit(n, m, w)` (in Python and C: `smallest_limit`).
