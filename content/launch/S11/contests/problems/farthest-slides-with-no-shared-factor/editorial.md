## Problem

**Find the largest distance between two coprime numbers in the list, and the smallest start.**

```text
Input     Output
4         2 2
6 5 4 9
```

In 6, 5, 4, 9 the pair 5 and 9 is two apart and coprime. No coprime pair is three apart, because 6 and 9 share 3.

## Understand The Problem

- Only the distance and the first position of the pair are printed.
- A pair needs `i < j`, so one slide gives `-1`.
- The number `1` is coprime to every number.

> **Note:** The distance is not monotone: a pair at distance 3 may exist while none exists at distance 2.

## Coming Up With The Solution

### Example 1: a tray with even numbers in the middle

Take 3, 8, 6, 5. For slide 1 the far slides are 5, then 6: 3 and 5 are coprime, so best becomes 3 with start 1. Nothing can be farther, so the other slides are not even tested.

**Why this example?** It shows that after a large best distance, later slides only need to check what is beyond it.

### Brute force

For each slide, scan partners from the far end. When almost all numbers are even, this is about 5 billion gcd calls.

### Optimal

Keep, for every `d`, how many numbers in the positions from `i + best + 1` on are multiples of `d`. The number coprime to `x` is the signed sum over square-free divisors of `x`. While it is positive, increase `best` and remove the front position. Positions are added once and removed once.

## Writing The Solution

Read the input, call `farthestPair`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:farthest-slides-with-no-shared-run]]

The time complexity is O((n + A) · 2^k), k ≤ 6 distinct primes and the extra space is O(A · 2^k).

Common mistake: binary searching the distance with "is there a pair exactly this far apart".

**When only improvements matter, a shrinking window plus a counting test is enough.**
