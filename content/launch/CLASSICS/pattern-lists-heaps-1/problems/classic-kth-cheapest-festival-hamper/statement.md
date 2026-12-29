Find the price of the k-th cheapest way to take one box from every stall. There are `r` stalls, and every stall sells `c` different boxes. The prices at one stall are written in increasing order (two boxes may cost the same).

A **hamper** takes **exactly one box from every stall**. Its price is the total of the chosen boxes. Two hampers are different if they differ in the box taken at some stall, even when their prices are equal.

**If all hampers are listed from cheapest to costliest, find the price of the k-th one.** Equal prices appear as many times as there are such hampers.

Write the function `kthHamper(prices, k)` (in Python and C: `kth_hamper`) that returns this price.
