Choose jobs for a harvester over `n` days to get the largest profit.

- If the machine works on day `i`, it earns `earn[i]` rupees.
- It is booked only as a **job of exactly `L` days in a row**, earning the sum of its days.
- Each job costs `c` rupees to move the machine.
- After a job ends, **at least `g` idle days** must pass before the next starts.
- Every job lies inside days `1` to `n`. Take as many as you like, or none.

**Return the largest profit.**

Write the function `bestProfit(earn, L, g, c)` (in Python and C: `best_profit`) that returns this profit.
