## Problem

**Lower plan roads by the least total so that the plan beats every other network strictly.**

```text
Input   Output
5 6     3
1 2 5
2 3 2
3 4 4
4 5 3
2 4 3
1 5 5
```

Two outside roads exist. Road 2-4 of price 3 closes a cycle with plan roads 2-3 and 3-4, and only 3-4 is too dear. Road 1-5 of price 5 also forces road 1-2 below 5. The total lowering is 3.

## Understand The Problem

- The first `n - 1` roads are the plan, a spanning tree.
- Every other road closes one cycle with the plan.
- The answer can be far larger than 32 bits.

> **Note:** The plan does not have to be a cheapest network at the start.

## Coming Up With The Solution

### Example 1: one dear plan path

Take the plan 1-2 (6), 2-3 (8) and an outside road 1-3 (7). The road 2-3 must be below 7, so it drops to 6. The road 1-2 is already below 7. The answer is 2.

**Why this example?** Only one of the two roads on the cycle needs work, so each plan road must be judged on its own.

### Brute force

Build every spanning tree and check which outside roads can replace each plan road. The number of trees explodes even for small maps.

### Optimal

A tree is the only minimum spanning tree exactly when every outside road is strictly dearer than every tree road on its path. So plan road `e` must cost less than `best`, the cheapest outside road covering it, and it needs a cut of `max(0, w - best + 1)`. Sort outside roads by price. For each one, climb both ends of its path. The first visitor of a plan road is the cheapest, so mark that road done with a disjoint set and never visit it again.

## Writing The Solution

Read the input, call `discountTotal`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:village-road-plan-only-cheapes-run]]

The time complexity is O((n + m) log m) and the extra space is O(n + m).

Common mistake: fixing only the dearest road on each path. All roads on the path must be below the outside price.

**For a unique minimum tree, compare each tree edge with the cheapest edge that could replace it.**
