Walk from halt `0` to exactly halt `n` with the smallest total sleeping fee.

- In one day you walk forward **1, 2 or 3 halts** and sleep where the day ends.
- Sleeping at halt `i` costs `fee[i]` rupees.
- **The number of halts walked on a day must differ from that of the day before.** The first day is free.

**Return the smallest total fee.**

Write the function `cheapestYatra(fee)` (in Python and C: `cheapest_yatra`) that returns this total.
