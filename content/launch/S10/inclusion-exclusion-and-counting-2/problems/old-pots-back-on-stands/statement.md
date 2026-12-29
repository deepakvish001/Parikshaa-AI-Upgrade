Count the ways to place `n` different pots on `n` stands so that exactly `r` old pots stand on their own stand.

`m` of the pots are **old**: each old pot has its own stand, and no two old pots share one. The other `n - m` pots are new and have no own stand. One pot goes on each stand.

Two ways are different if some stand gets a different pot. **Return the count modulo `1000000007`.**

Write the function `countPlacements(n, m, r)` (in Python and C: `count_placements`).
