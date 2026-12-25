## Problem

**Count the groups of adjacent meters whose gcd times length is at least T.**

```text
Input       Output
4 12        5
6 12 18 5
```

With T = 12, five groups qualify. The single 6 has score 6, and every group holding 5 has common block 1.

## Understand The Problem

- The common block of a group is the gcd of its loads.
- The score grows with length but drops when the gcd drops.

> **Note:** A longer group can fail while a still longer one passes, so two pointers do not work.

## Coming Up With The Solution

### Example 1: a score that falls and rises

Take loads 6, 2, 2, 2 and T = 6. The score of the first group is 6, then 2 meters give 4, 3 meters give 6, 4 give 8.

**Why this example?** It shows that the good ends are not one unbroken stretch.

### Brute force

Try every start and every end. With 70000 meters that is about 2.4 billion groups.

### Optimal

Fix the last meter `r`. Moving the start left, the gcd only goes down, and each change at least halves it, so there are at most about 30 values. Starts with the same gcd form a block. Build the blocks of `r` from those of `r - 1` by taking gcd with `a[r]` and merging equal neighbours. In a block with gcd `g`, a start qualifies when its length is at least `T / g` rounded up, so they are the leftmost starts of the block. A sparse table with binary search finds the same blocks too.

## Writing The Solution

Read the input, call `countGroups`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:meter-groups-worth-a-bulk-cont-run]]

The time complexity is O(n log A) and the extra space is O(log A).

Common mistake: using two pointers as if the score only increased.

**For a fixed end there are only a few different gcds, so handle each as one block.**
