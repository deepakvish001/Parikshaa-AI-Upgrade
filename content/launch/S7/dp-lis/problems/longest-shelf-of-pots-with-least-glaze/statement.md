Find the longest strictly increasing subsequence of sizes, and among all of that length, the cheapest.

There are `n` pots in a fixed order. Pot `i` has size `s[i]`, and glazing it costs `c[i]` rupees.

- Pick some pots and **keep their order**. The sizes must **strictly rise**.
- You want **as many pots as possible**.
- Among all ways to pick that many, take the **smallest total glazing cost**.

**Return the largest number of pots and the smallest total cost for that number.**

Write the function `bestDisplay(n, s, c)` (in Python and C: `best_display`) that returns the count and the cost.
