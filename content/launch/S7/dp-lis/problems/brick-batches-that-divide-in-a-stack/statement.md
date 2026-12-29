Choose batches that can be ordered so that each size divides the next, with the largest total.

There are `n` batches, and batch `i` holds `s[i]` bricks. You load one pallet with whole batches.

- The batches on a pallet can be placed in **any order**.
- **Each batch size must divide the size of the batch placed after it** without remainder.
- Batches of the same size may all be used.

**Return the largest total number of bricks on one pallet.**

Write the function `mostBricks(n, s)` (in Python and C: `most_bricks`) that returns this total.
