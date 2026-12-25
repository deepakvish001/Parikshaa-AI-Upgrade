## Problem

**Decide whether some right-or-down walk never goes below zero baskets and ends at zero.**

```text
Input   Output
1       YES
2 3
(()
)()
```

The walk right, right, down reads `(`, `(`, `)`, `)`. The count is 1, 2, 1, 0 and never negative.

## Understand The Problem

- `(` adds one basket and `)` removes one.
- The first and last stalls count too.
- The count must never be negative, not even for one step.

> **Note:** Many walks reach the same stall with different counts, and any of them may be the one that finishes well.

## Coming Up With The Solution

### Example 1: two ways into one stall

A stall can be reached with count 1 from the left and count 3 from above. If the signs ahead are `)` three times, only count 3 finishes. If you keep the smallest count, you lose it.

**Why this example?** It shows that one number per stall is not enough.

### Brute force

Try every walk, one by one, and count. A ground of 100 by 100 has more than 10^58 walks, so this never ends.

### Optimal

For each stall keep the set of counts that some walk can have there. Take the union of the sets above and on the left, then add 1 or subtract 1. Remove negative counts, and counts larger than the stalls still ahead. The last stall's set tells the answer. A set has at most about 200 values, so the work is about m · n · (m + n). Rows can reuse the same array.

## Writing The Solution

Read the input, call `balancedPath`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-mela-tiles-bracket-wal-run]]

The time complexity is O(m · n · (m + n)) and the extra space is O(n · (m + n)).

Common mistake: marking a stall as visited without the count. A second walk can arrive with a count that finishes well.

**When a path must satisfy a running condition, make the running value part of the state.**
