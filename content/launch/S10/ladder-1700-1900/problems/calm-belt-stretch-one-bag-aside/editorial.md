## Problem

**Count the stretches that become level enough when at most one bag is set aside.**

```text
Input        Output
5 2          11
3 9 4 12 3
```

In `3 9 4 12 3` with `d = 2`, the triple `3 9 4` works without the 9, but `9 4 12` has no single bag whose removal helps. So 11 stretches are calm.

## Understand The Problem

- A stretch is a block of neighbours.
- Setting a bag aside changes only which weights are compared.
- The count can reach about 5 billion, so it needs 64 bits.

> **Note:** Every part of a calm stretch is calm, because the same bag can be set aside there, or none.

## Coming Up With The Solution

### Example 1: the odd bag is light

Take weights 10, 1, 10 with `d = 1`. Setting aside a 10 leaves 1 and 10, which is bad. Setting aside the 1 leaves 10 and 10, which is fine. All 6 stretches are calm.

**Why this example?** Only removing the minimum works here, so checking the maximum alone is wrong.

### Brute force

Try every stretch and every bag to set aside. It takes about `n^4` steps.

### Optimal

Because parts of calm stretches are calm, the smallest good left end never moves back, so use two pointers. To make a window calm you only gain by setting aside one heaviest bag or one lightest bag. So it is calm if `secondHeaviest - lightest ≤ d` or `heaviest - secondLightest ≤ d`. A multiset, or a tree over positions that keeps two extremes on each side, gives these four values. For every right end, move the left end until the test passes, and add the window length.

## Writing The Solution

Read the input, call `countCalm`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:calm-belt-stretch-one-bag-asid-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: removing all copies of the maximum, or storing the count in 32 bits.

**With one deletion allowed, keep the two best values on each side instead of one.**
