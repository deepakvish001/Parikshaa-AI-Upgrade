## Problem

**For each vendor, find the most fee from the other vendors on a road of `W` metres.**

```text
Input   Output
4 6     100 95 95 100
3 50
4 60
2 40
3 45
```

Removing vendor 1 or 4 still allows the pair 2 and 3 for 100. Removing 2 or 3 leaves the pair 1 and 4 for 95.

## Understand The Problem

- Each of the `n` answers is independent.
- Every other vendor can be chosen at most once.
- The road need not be full.

> **Note:** There are up to 1000 questions, each a full knapsack on its own.

## Coming Up With The Solution

### Example 1: one vendor inside every good plan

Road 5 with vendors (5, 8), (2, 5) and (3, 6). Without the first, the other two fit and give 11. Without the second, the best is 8. Without the third, it is also 8.

**Why this example?** It shows that the missing vendor changes which group wins.

### Brute force

Run the knapsack again for every missing vendor. That costs about 1000 × 1000 × 5000 steps, far too slow.

### Optimal

The vendors left after removing `i` are those before it and those after it. Let `before[i][c]` be the best fee from the first `i` vendors on `c` metres, and store all of these rows. Then walk `i` from the back, keeping one row `after` for the later vendors. The answer is the largest `before[i][c] + after[W - c]` over all `c`. After that, add vendor `i` to `after`. The total is about three passes of `n × W`.

## Writing The Solution

Read the input, call `bestWithout`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:mela-profit-if-one-vendor-leav-run]]

The time complexity is O(n · W) and the extra space is O(n · W).

Common mistake: subtracting `fee[i]` from the overall best. Without that vendor a completely different set may win.

**"Leave one out" is a prefix joined with a suffix.**
