Baldev owns a harvester. For the next `n` days, he knows that if the machine works on day `i`, it earns `earn[i]` rupees.

Farmers book it only as a **job of exactly `L` days in a row**. Each job earns the sum of its days, but moving the machine to the farm costs him `c` rupees per job. After a job ends, the machine needs **at least `g` idle days** before the next job can start. Every job must lie inside days `1` to `n`. He may take as many jobs as he likes, or none.

**Find the largest profit Baldev can make.**

Write the function `bestProfit(earn, L, g, c)` (in Python and C: `best_profit`) that returns this profit.
