## Problem

**Find the smallest crowd that splits into whole equal groups at every fork.**

```text
Input       Output
6           6
1 1 2 2 2
```

The path gate, point 2 divides the crowd by 2 and then by 3, so it needs a multiple of 6. The other path needs only a multiple of 2.

## Understand The Problem

- The number of ways of a point is how many points have it as parent.
- A point with 0 or 1 ways needs nothing.
- The answer is the LCM of the products along all paths.

> **Note:** A path that splits in 2 many times makes a huge power of 2, so the answer needs big numbers.

## Coming Up With The Solution

### Example 1: two levels with different counts

The gate splits in 4. One of its points splits in 6, another in 9. The paths need `4 × 6 = 24` and `4 × 9 = 36`. The LCM of 24 and 36 is 72: the largest power of 2 is 3, and of 3 is 2.

**Why this example?** Neither path alone is enough, and the plain product is far too big. Only the largest power of each prime matters.

### Brute force

For every point multiply all the counts above it and take the LCM of the results. In a long corridor with forks this is billions of steps on huge numbers.

### Optimal

Factorise each count with a smallest-prime table. Walk the tree with your own stack. On entering a point add its primes to `used`, update `best`, and on leaving subtract them. At the end multiply every prime `best[p]` times into a big number. Gather small factors into one number up to `10^9` first, so the big number is touched only a few thousand times.

## Writing The Solution

Read the input, call `smallestCrowd`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:footbridge-forks-smallest-crow-run]]

The time complexity is O(n log n + D^2 / 81), D is the number of digits and the extra space is O(n).

Common mistake: taking the LCM of the counts, which forgets that two splits on one path multiply.

**LCM means the largest power of each prime; an undo on the way out keeps the powers of one path only.**
