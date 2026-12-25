## Problem

**Find the shortest walk from plot 1 whose total flowers reach `target`.**

```text
Input    Output
2 3 48   16
1 2 5
2 1 1
1 1 2
```

The two paths between plots 1 and 2 form a round worth 6, and 15 paths give at most 47.

## Understand The Problem

- The flowers of a path are picked again on every use.
- Every plot has a way out, so a walk can always be made longer.
- The answer can be far too big to walk step by step.

> **Note:** Flowers are never negative. So the best total for `L` paths never goes down when `L` grows.

## Coming Up With The Solution

### Example 1: a single loop

A plot with a loop of 4 flowers and `target = 13`. Jumps of 2 and 1 paths give 12, still short. A jump of 4 would give 16, so it is refused. The answer is 4.

**Why this example?** It shows that we keep only jumps that stay short.

### Brute force

Keep the best total per plot and add one path at a time. With a target of 10^15 and tiny flowers this never ends in time.

### Optimal

A table for `2^j` paths holds the most flowers from `u` to `v`. Two tables join with max over the middle plot and plus. Cap every value at `target`, so nothing overflows. Build 57 tables. Keep the row for plot 1. Try the largest jump first; take it only if the best value is still below `target`. After the last jump `walked` is the longest short walk, so the answer is `walked + 1`. A loop with flowers has at most `k` paths, so the answer is at most about `5·10^16`. If all 57 jumps are taken, the target is never reached.

## Writing The Solution

Read the input, call `fewestPaths`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fewest-garden-paths-for-flower-run]]

The time complexity is O(k³ · 57) and the extra space is O(k² · 57).

Common mistake: forgetting the cap, or preparing too few levels.

**When the best value only grows, jump forward and stop just before the goal.**
