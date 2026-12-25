## Problem

**Choose 0 to K bundles on every patch so that patch costs plus pair penalties are smallest.**

```text
Input       Output
1 3 2 2 3   6
6 2 0
4 1 6
0 3 8
```

With 1, 1 and 0 bundles the patches cost 3, the first pair has exactly 2 and pays nothing, and the second is 1 short and pays 3.

## Understand The Problem

- Each patch has its own list of `K + 1` costs, in no particular order.
- A pair is two patches that share a side.
- The penalty grows with how far the two patches are from `T` together.

> **Note:** There are up to 9^64 choices, and even one row has 9^8 of them.

## Coming Up With The Solution

### Example 1: two patches

Take two patches with K = 1, T = 1, W = 4, costs 0 and 3 for the first and 0 and 1 for the second. Choosing 0, 0 costs 4. Choosing 1, 0 costs 3. Choosing 0, 1 costs 1, which is the best.

**Why this example?** The cheapest count of each patch alone is not the best choice together.

### Brute force

Try every choice on every patch. That is hopeless beyond a few patches.

### Optimal

Make a chain S, v1, ..., vK, T for each patch. Cutting edge number x means x bundles, and infinite edges backwards allow only one cut per chain. A penalty on a difference can be written as a sum over levels: it counts the t for which exactly one of "a is at least t" and "b + s is at least t" is true. So join those two chain nodes with capacity W in both directions. Our penalty uses a sum. Colour the grid like a chess board and on black patches let y = K - x. Every pair has one patch of each colour, and `|a + b - T| = |a - y - (T - K)|`. Levels beyond the chain are the source or the sink; a source-sink edge is a penalty that every choice pays. The minimum cut is the answer.

## Writing The Solution

Read the input, call `minCost`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:elephant-feeding-patches-grass-run]]

The time complexity is max flow on R*C*K nodes and the extra space is O(R*C*K).

Common mistake: turning the shift around. Level `t` of the white chain meets level `t - (T - K)` of the black chain.

**When neighbours are penalised on their sum, flip one side of a bipartite graph and cut.**
