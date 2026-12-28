## Problem

**Measure how large the best total gets by luck alone, and give every tweak a p-value that counts the other tweaks.**

```text
Input      Output
1          0.666667 3.000000
3 2        1 3
50 52 47   1 4
54 55 49   1 3
55 51 48
```

The real best is 9 / 3 = 3 photos a seed. The largest totals of the 8 worlds add up to 16, so luck alone gives 16 / 8 / 3 = 0.666667.

## Understand The Problem

- One sign belongs to one seed and acts on all tweaks, so tweaks that move together stay together.
- The real world counts, so no count is 0 and no p-value is under $1 / 2^n$.
- The step count lies between the own count and the full count.

> **Note:** With 5 seeds the smallest possible p-value is 1 / 32. Fewer than 5 seeds can never reach 0.05, however large the win.

## Coming Up With The Solution

### Example 1: two seeds, two tweaks

Tweak A has differences 3 and 1, tweak B has 2 and -2. The totals are 4 and 0. The four worlds give A 4, -2, 2, -4 and B 0, -4, 4, 0. The largest totals are 4, -2, 4, 0, so luck is 6 / 4 / 2 = 0.75. The full count of A is 2, its own count is 1.

**Why this example?** A alone is matched only by the real world. With B in the race, a second world reaches 4 by luck.

### Brute force

Visit each world, add up each total and search for the largest one with loops. The largest input has about 4 million totals of up to 16 terms.

### Optimal

Signs times differences gives all totals in one matrix product. Sort the columns by falling real total. A running maximum from the last column to the first gives the largest total over places $i$ to $m$ in every world at once. Count, and let a running maximum over the counts stop them from falling.

## Writing The Solution

Read the input, call `lucky_best`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(2^n m n) and the extra space is O(2^n m).

Common mistake: Flipping signs for each tweak on its own, or multiplying the p-value by the number of tweaks. Both forget that the tweaks share the seeds and the base, so their luck is shared too.

**The best of many must beat the best that luck gives to many.**
