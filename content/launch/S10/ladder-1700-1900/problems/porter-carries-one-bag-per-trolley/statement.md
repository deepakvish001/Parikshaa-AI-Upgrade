`n` bags stand in a line at the end of the luggage belt, and bag `i` weighs `w_i` kilos. They must leave the belt **in this order** on **at most** `m` trolleys, so each trolley takes a block of bags that are next to each other in the line.

A porter walks beside every trolley. He can carry **at most one bag of that trolley** in his hands, and that bag does not load the trolley. The porter chooses which one.

All trolleys have the same load limit `C`: the weight on a trolley, without the porter's bag, may not be more than `C`.

**Find the smallest limit `C` with which all the bags can leave.**

Write the function `smallestLimit(n, m, w)` (in Python and C: `smallest_limit`) that returns it.
