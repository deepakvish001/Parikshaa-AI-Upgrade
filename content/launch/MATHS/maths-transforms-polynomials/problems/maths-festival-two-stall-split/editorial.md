## Problem

**For every set of items, add up the ways of all fair splits between the two stalls.**

```text
Input     Output
2 1       5 16 22 32
1 2 3 4
5 6 7 8
```

With items {0, 1} the fair splits give one item to each stall: 2 times 7 plus 3 times 6, which is 32.

## Understand The Problem

- A set is a number, and its bits say which items are in it.
- Every item of `s` goes to one stall, so the two sets share nothing.
- Only the sizes decide whether a split is fair.

> **Note:** `a[0]` and `b[0]` are the ways for an empty stall, and they are not always 1.

## Coming Up With The Solution

### Example 1: three items, equal sizes

Take k = 3 and d = 1, and s = 7. The sizes can be (1, 2) or (2, 1), because (0, 3) differs by 3. So we add `a[t] * b[7 - t]` for the six sets `t` of size 1 or 2.

**Why this example?** It shows that the rule removes whole groups of splits by size, never single sets.

### Brute force

For every `s`, try all `t` inside it. That is at most 3^15 steps if you walk only over subsets, and 4^15 if you scan every number, which is about a billion.

### Optimal

Make one table per set size and take subset sums of each. A product of two summed tables mixes all pairs inside `s`, even overlapping ones. Undoing the sums keeps the pairs whose union is exactly `s`. If the two sizes add to the size of `s`, the union has no overlap. So collect table `i` times table `j` into table `i + j`, only when `|i - j| ≤ d`.

## Writing The Solution

Read the input, call `fairSplit`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-festival-two-stall-split-run]]

The time complexity is O(2^k · k^2) and the extra space is O(2^k · k).

Common mistake: forgetting the absolute value, so that one stall may get far more items than the other.

**Sizes add up only for disjoint sets, so keep the size as an extra dimension.**
