## Problem

**Cut the tunnel into stretches so that masks and crew setups cost the least in total.**

```text
Input         Output
6 3 5         28
1 2 4 7
1 1 3 4 4 0
```

Metres 1 to 3 need two filters and cost 17. Metres 4 to 6 need one filter and cost 11. The total is 28.

## Understand The Problem

- The mask depends on the kinds in the whole stretch, not on one metre.
- Every metre of the stretch pays `price[f]`, also the metres with clean air.
- `price` may stay the same when `f` grows, but it never falls.

> **Note:** Only the number of kinds matters for the cost, and it has at most `k + 1` values.

## Coming Up With The Solution

### Example 1: three metres

Take prices 0, 1, 5, setup 2 and gas 3, 1, 0. The first metre costs 5 + 2 = 7. For two metres, a new crew gives 7 + 1 + 2 = 10, one crew gives 12. For three metres, a new crew from metre 2 gives 7 + 2 + 2 = 11, and one from metre 3 gives 10 + 0 + 2 = 12. The answer is 11.

**Why this example?** The best cut is where kind 1 ends, not where a new kind begins.

### Brute force

Try every start for every end. For n = 100000 that is about 5 billion pairs.

### Optimal

Let a crew wear `f` filters whenever at most `f` kinds appear. This only adds plans that are not cheaper. For one `f`, the allowed starts form a window whose left end never moves back: it is the last metre of the `(f + 1)`-th most recent kind. In that window you need the smallest `cost[j] - price[f] * j`, and a monotonic deque keeps it.

## Writing The Solution

Read the input, call `cheapestClearing`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:gas-mask-filter-crews-run]]

The time complexity is O(n · k) and the extra space is O(n · k).

Common mistake: taking only the longest stretch for each `f`. The cost before it is the smallest, but the stretch itself is longer.

**When extra resources never help, replace "exactly f" by "at most f".**
