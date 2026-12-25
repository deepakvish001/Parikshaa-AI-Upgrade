A clerk at the electricity board has the readings of `n` meters in a lane. To save space in a register, he writes each reading of a block of meters as **first reading of the block + (whole number) × step**. The whole number may be negative or zero.

**For each block `l..r`, find the largest step that works for every meter of the block.** If all readings in the block are equal, every step works: print `0` then.

Write the function `largestSteps(a, queries)` (in Python and C: `largest_steps`) that returns one answer per query, in order.
