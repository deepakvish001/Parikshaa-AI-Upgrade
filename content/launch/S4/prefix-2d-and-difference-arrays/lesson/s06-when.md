Prefix sums and difference arrays are 2 sides of 1 idea. A prefix turns changes into totals. A difference turns totals into changes. So ask: **what changes, and what is read?**

| The problem | The tool | Cost |
|---|---|---|
| Fixed values, many range or rectangle sums | prefix sum (1D or 2D) | O(n·m + q) |
| Many adds, values read once at the end | difference array (1D or 2D) | O(k + n·m) |
| Many adds first, then many sums | difference, then prefix of the result | O(k + n·m + q) |
| Adds and sums mixed | Fenwick or segment tree (later) | O(log n) per step |

The 3rd row is common in contests. Build the final grid from the updates with a 2D difference, then a 2D prefix of that grid. Both passes use the same 4-term formula.

Quick signs in a statement:

- "**Answer q queries** on a fixed grid": prefix sum.
- "**Each operation adds** to a range", then "print the result": difference array.
- "**How many intervals cover** each point?": difference array with `x = 1`.
- "**After all operations**, answer queries": both, in that order.

A grid of 2000 × 2000 has 4 · 10^6 cells. A few passes over it fit in 1 second. A loop over each rectangle, for 10^5 updates, does not.

> **Note:** A difference array is an **offline** tool. It needs all the updates before the first read.
