A school garden has `n` stands in a row and `n` different pots. After painting day, the pots go back, one pot on each stand. `m` of the pots are **old**: each old pot has its own stand, and no two old pots share one. The other `n - m` pots are new and have no own stand.

**Count the ways to place the pots so that exactly `r` old pots stand on their own stand.** Two ways are different if some stand gets a different pot. Give the count modulo `1000000007`.

Write the function `countPlacements(n, m, r)` (in Python and C: `count_placements`) that returns this number.
