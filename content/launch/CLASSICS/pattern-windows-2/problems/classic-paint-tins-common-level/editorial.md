## Problem

**For every level x, find the total number of one-spoon steps that make all tins hold x.**

```text
Input     Output
4 4       10
7 2 9 4   14
5 2 8 7   12
          10
```

For level 5 the tins 7, 2, 9 and 4 are 2, 3, 4 and 1 steps away, so the answer is 10. Each other level is worked out the same way.

## Understand The Problem

- One step changes one tin by one spoon, so a tin costs `|a[i] - x|` steps.
- The queries do not change the tins.
- Answers come out in the order of the queries.

> **Note:** The answer for one query can be near 4 × 10^13, so it needs a 64-bit type.

## Coming Up With The Solution

### Example 1: three tins and one level in the middle

Take tins 8, 1, 4 and level 5. Sorted they are 1, 4, 8, with running totals 0, 1, 5, 13. Two tins are at most 5: they need 2 × 5 - 5 = 5 spoons. One tin is above: it loses 13 - 5 - 5 = 3 spoons. The total is 8.

**Why this example?** The level falls between tins, so both groups are non-empty and both formulas are used.

### Brute force

For each query, add the distance of every tin. That is 40000 × 40000 = 1.6 billion additions in the worst case, too slow for the time limit.

### Optimal

The distance `|a[i] - x|` is `x - a[i]` for tins up to `x`, and `a[i] - x` for the others. After sorting, the first group is a block of `k` tins at the start. Its cost is `x * k - pre[k]`. The second group costs `pre[n] - pre[k] - x * (n - k)`. Find `k` with a binary search for the first tin larger than `x`. Sorting happens once, and every query after it takes only a logarithm of `n`.

## Writing The Solution

Read the input, call `levelSteps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-paint-tins-common-leve-run]]

The time complexity is O((n + q) log n) and the extra space is O(n).

Common mistake: letting `x * k` be computed in 32 bits, or letting the search stop before index `n`.

**Sort once, keep running totals, and every block of values becomes a formula.**
