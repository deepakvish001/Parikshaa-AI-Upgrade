Several servers answer requests. Each keeps only a small table: for every waiting time in `values` (milliseconds, rising), **how many** of its requests took exactly that long. The boss wants one report for **all requests of all servers together**: "p percent of the requests took at most this long".

For N requests in rising order of time, the value for a whole number p from 1 to 100 is the one at place

$$\text{rank} = \left\lceil \frac{p \cdot N}{100} \right\rceil$$

counted from 1. No values are mixed or averaged: the answer is always a number from `values`.

**The starter holds the team's program, and its report is wrong.** While there was one server, every number was right. Then a small second server was added. Now the report for the first sample says that 95 percent of the requests took at most 210 ms. But 10 of the 110 requests took 400 ms, and none took 210 ms.

**Repair `slow_report(values, counts, ps)`.** `values` has m numbers, `counts` has one row for each server and m columns, `ps` holds the wanted percents. Return one value of `values` for each p, in the order of `ps`. A server may have had no requests at all.

The program around your function reads the cases and prints the results.
