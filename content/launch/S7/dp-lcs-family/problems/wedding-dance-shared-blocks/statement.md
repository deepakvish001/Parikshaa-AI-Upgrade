Find the most steps two routines can share, when they are shared only in unbroken blocks of at least `k` steps.

Each routine is a string, one letter for each step. A **block** is a run of at least `k` steps that appears **without a break** in both routines.

The blocks must come in the same order in both routines and must not overlap. Steps between blocks are dropped.

**Return the largest total number of steps in the blocks.** If no block can be made, the answer is `0`.

Write the function `blockSteps(a, b, k)` (in Python and C: `block_steps`).
