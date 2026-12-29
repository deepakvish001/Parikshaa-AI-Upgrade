Hire exactly `k` halwais so that tent rent plus fees is as small as possible.

There are `n` halwais. Halwai `i` can arrive on day `a[i]` (from today) and charges `c[i]` rupees. Cooking starts only when **every hired halwai has arrived**, and the tent costs `R` rupees per day until then: if the last hired halwai arrives on day `D`, it costs `R · D`. So the total cost of a team is

`R · (the latest arrival day in the team) + (the sum of the fees of the team)`.

Halwais with the same arrival day are all there that day.

There are `t` weddings. **For each, print the smallest total cost of a team of exactly `k`.**

Write `leastCost(arrive, fee, k, rent)` (in Python and C: `least_cost`). A wedding has up to `10^5` halwais, so trying every team is too slow.
