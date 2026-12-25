## Problem

**Find the fewest windows that restart all servers while every window respects the total limit and each cluster's limit.**

```text
Input   Output
3 4     3
5 3
4 1
2 0
```

11 servers, 4 per window, so at least 3 windows, and the first cluster also forces 3. A plan with 3 exists.

## Understand The Problem

- A cluster may have `s - h` servers down at once.
- Each server restarts once.
- If some cluster has `s = h`, the answer is `-1`.

> **Note:** Both limits give a lower bound on their own.

## Coming Up With The Solution

### Example 1: two clusters

With k = 3, clusters (4 servers, lose 1) and (2 servers, lose 2): the total bound is 2, the first cluster needs 4. So the answer is 4.

**Why this example?** The small cluster limit matters more than the total.

### Brute force

Try every possible window over all states of remaining servers. This only works for tiny inputs.

### Optimal

Let `T` be the largest of `ceil(total / k)` and every `ceil(s / (s - h))`. Fewer than `T` windows is impossible. To reach `T`, list the servers cluster by cluster and deal them to windows 1, 2, ..., T, 1, 2, ... in turn. A window gets at most `ceil(total / T)`, which is at most `k`. A cluster's servers are consecutive in the list, so a window gets at most `ceil(s / T)` of them, which is at most `s - h`. So `T` works.

## Writing The Solution

Read the input, call `restartWindows`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:restart-windows-that-keep-clus-run]]

The time complexity is O(c) and the extra space is O(1).

Common mistake: Holding the total in a 32-bit number.

**When every lower bound can be met at once, the answer is their maximum.**
