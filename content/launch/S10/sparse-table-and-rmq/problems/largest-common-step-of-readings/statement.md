You have the readings of `n` meters. **For each block `l..r`, find the largest step such that every reading of the block can be written as first reading of the block + (whole number) × step.**

- The whole number may be negative or zero.
- If all readings in the block are equal, every step works: print `0` then.

Write the function `largestSteps(a, queries)` (in Python and C: `largest_steps`) that **returns one answer per query, in order**.
