## Problem

**Add the lines one by one and report the first one after which no whole non-negative numbers fit.**

```text
Input   Output
3 4     4
1 2 5
2 3 4
1 3 7
2 2 4
```

Lines 1 to 3 fix the three hives at 4, 1 and 3, and line 4 asks hive 2 to hold 2.

## Understand The Problem

- Each line joins two hives, so hives form groups.
- In a group one unknown `z` decides every hive: it is `z + c` or `−z + c`.
- A hive can never be negative or hold half a frame.

> **Note:** Equations alone are not enough: a ledger can agree with itself and still need a negative hive.

## Coming Up With The Solution

### Example 1: a chain that goes negative

Lines `1 2 1`, `2 3 5`, `3 4 0`. Hive 2 is `1 − z` and hive 3 is `4 + z`. The third line makes hive 4 equal to `−4 − z`, which needs `z ≤ −4`. But `z` is at least 0, so line 3 fails.

**Why this example?** There is no cycle here, and still the line is impossible.

### Brute force

After each line, walk every group again and check all equations and ranges. That is about `m` times `n + m` steps.

### Optimal

Keep a disjoint set. Each hive stores a sign and an offset to its root, and each root stores the range of `z`. For a line in one group, if the signs are opposite, `z` disappears and the constants must give `t`. If the signs are equal, `z` is fixed; it must be a whole number inside the range. For a line between two groups, the line expresses one root's number through the other. Move that root's range with this formula, intersect the two ranges, and fail if nothing is left. Path compression updates signs and offsets.

## Writing The Solution

Read the input, call `firstBadLine`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:frame-ledger-first-impossible-run]]

The time complexity is O((n + m) α(n)) and the extra space is O(n).

Common mistake: forgetting that the range of the absorbed group must move to the new root.

**A disjoint set can carry a formula on every edge and a range on every root.**
