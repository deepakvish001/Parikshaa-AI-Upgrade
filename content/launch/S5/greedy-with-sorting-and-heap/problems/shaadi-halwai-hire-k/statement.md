Mishra ji is the most famous caterer in Varanasi, and this winter he has a big wedding to cook for. He needs **exactly `k` halwais** for the sweets. `n` halwais from nearby towns are free, and each one has sent a message: halwai `i` can **reach Varanasi on day `a[i]`** (days are counted from today), and his **fee** for the wedding is `c[i]` rupees.

The sweets are made together in one big kitchen tent, so the cooking can start only when **every hired halwai has arrived**. Mishra ji has already put up the tent, and it costs `R` rupees for each day it stands before the cooking starts. So if the last hired halwai arrives on day `D`, the tent costs `R · D` rupees.

The total cost of a team is

`R · (the latest arrival day in the team) + (the sum of the fees of the team)`.

**For each wedding, print the smallest total cost of a team of exactly `k` halwais.**

Halwais who arrive on the same day are all there on that day. There are `t` weddings (test cases). Write the function `leastCost(arrive, fee, k, rent)` (in Python and C: `least_cost`) that returns this cost for one wedding. A wedding can have up to `10^5` halwais, so trying every team is far too slow.
