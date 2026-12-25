## Problem

**Put gifts into two suitcases with separate limits for the most joy.**

```text
Input   Output
4 4 4   110
3 50
3 50
2 30
2 30
```

A 3 kg gift goes into one suitcase and both 2 kg gifts into the other, for 110.

## Understand The Problem

- Each gift has three choices: first, second, or left behind.
- The limits are separate.
- A suitcase does not need to be full.

> **Note:** Room in one suitcase cannot help the other.

## Coming Up With The Solution

### Example 1: one bag of 6 is not two bags of 3

Take limits 3 and 3, and three gifts of 2 kg with joy 5 each. One big 6 kg bag would hold all three. In two bags each holds only one, so the answer is 10.

**Why this example?** It shows exactly what joining the limits gets wrong.

### Brute force

Try all three choices for each gift. That is 3^100 ways for 100 gifts.

### Optimal

Let `best[a][c]` be the most joy when the first suitcase has room `a` and the second room `c`. A new gift leaves the value as it is, or uses `best[a - w][c] + joy`, or `best[a][c - w] + joy`. Walk `a` and `c` downwards, so both cells read still belong to the earlier gifts. The answer is `best[A][C]`. The work is about 100 × 100 × 100, a million steps.

## Writing The Solution

Read the input, call `bestPacking`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-suitcases-for-the-trip-hom-run]]

The time complexity is O(n · A · C) and the extra space is O(A · C).

Common mistake: filling the first suitcase as well as possible and then the second from what is left. The best first load can spoil the second.

**Each bag gets its own dimension, and each item picks at most one bag.**
