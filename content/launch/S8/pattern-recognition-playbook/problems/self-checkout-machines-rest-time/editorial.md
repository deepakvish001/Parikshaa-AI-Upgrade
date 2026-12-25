## Problem

**Find the fewest seconds in which all the machines together can scan `B` books.**

```text
Input     Output
2 5 2 3   9
2 4
```

Machine 1 takes 2 seconds a book and rests 3 seconds after every 2 books. By second 9 it has 3 books and machine 2, at 4 seconds, has 2, so 5 books fit.

## Understand The Problem

- The rest comes between blocks of `c` books, not after the final book.
- Machines work at the same time.
- The answer can be far above 32 bits.

> **Note:** More time never scans fewer books. That monotone behaviour is what a binary search needs.

## Coming Up With The Solution

### Example 1: one machine with a long rest

Take one machine with `t = 2`, `c = 3`, `r = 10` and `B = 7`. A block of 3 books with its rest lasts 16 seconds. In 34 seconds there are 2 full blocks, 6 books, and 2 seconds left for 1 more. In 33 seconds only 6 fit. So the answer is 34.

**Why this example?** It shows the cap on the leftover time, and that the last rest is never paid.

### Brute force

Hand out books one at a time to the machine that finishes its next book first. With a billion books this needs a billion steps.

### Optimal

For a fixed time `T`, each machine can be counted on its own: `full = T // (c·t + r)` blocks, plus `min(c, leftover // t)` books. Add these and stop once you reach `B`. The smallest `T` that works is found by binary search between 0 and the time the fastest machine needs alone.

## Writing The Solution

Read the input, call `fastestCheckout`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:self-checkout-machines-rest-ti-run]]

The time complexity is O(m log(answer)) and the extra space is O(1).

Common mistake: not limiting the leftover books to `c`, which counts books scanned while the machine should be resting.

**When "how much can be done in time T" is easy, binary search on the time.**
