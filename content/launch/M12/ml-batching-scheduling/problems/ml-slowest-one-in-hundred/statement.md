**Repair `slow_report(values, counts, ps)`.** It reports, for **all requests of all servers together**, "p percent of the requests took at most this long", and with more than one server it is wrong. For the first sample it says 95 percent took at most 210 ms, but 10 of the 110 requests took 400 ms, and none took 210 ms.

Each server keeps only a small table: for every waiting time in `values` (milliseconds, rising), **how many** of its requests took exactly that long. For N requests in rising order of time, the value for a whole number p from 1 to 100 is the one at place

$$\text{rank} = \left\lceil \frac{p \cdot N}{100} \right\rceil$$

counted from 1. The answer is always one of the numbers in `values`.

`values` has m numbers, `counts` has one row for each server and m columns, `ps` holds the wanted percents. Return one value of `values` for each p, in the order of `ps`. A server may have had no requests at all.

The program around your function reads the cases and prints the results.
