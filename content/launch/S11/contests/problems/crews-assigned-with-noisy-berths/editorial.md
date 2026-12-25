## Problem

**Count the plans with exactly `t` crews in one of their own noisy cabins.**

```text
Input   Output
3 4 1   11
1 1
2 3
3 4
```

The noisy pairs form two groups, a single pair and a chain. Combining their counts with inclusion and exclusion gives 11.

## Understand The Problem

- A plan is an injection of crews into cabins.
- Each cabin being noisy for at most two crews makes every graph vertex of degree at most 2.
- Spare cabins matter: the free crews choose among `m - k` cabins.

> **Note:** A crew in a noisy cabin uses one edge of the graph, so the sleepless crews are a matching.

## Coming Up With The Solution

### Example 1: two crews and one shared cabin

Crew 1 and crew 2 both hate only cabin 1, and m = 2. The chain has 2 pairs, so there are 1, 2, 0 ways to force 0, 1, 2 pairs. Plans with none sleepless are 1·2 - 2·1 = 0.

**Why this example?** The shared cabin stops both crews from being sleepless together.

### Brute force

Try every injection. It is far too slow beyond ten crews.

### Optimal

Let `r[k]` be the number of ways to choose `k` disjoint noisy pairs. A chain of `L` pairs gives `C(L-k+1, k)`, a ring of `L` pairs gives `L/(L-k)·C(L-k, k)`. Multiply all polynomials, always the two smallest first, with NTT. A chosen set of `k` pairs can be completed in `(m-k)!/(m-n)!` ways, and exactly `t` is the alternating sum over `k` of `C(k,t)·r[k]` times that.

## Writing The Solution

Read the input, call `countPlans`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:crews-assigned-with-noisy-bert-run]]

The time complexity is O(n log² n + m) and the extra space is O(n + m).

Common mistake: forgetting the rings, or using `(n-k)!` when there are spare cabins.

**Degree at most two means paths and cycles, and their matching counts are closed formulas.**
