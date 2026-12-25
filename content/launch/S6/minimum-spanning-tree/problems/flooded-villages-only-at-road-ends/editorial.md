## Problem

**Find the cheapest connecting plan in which no flooded village has two roads.**

```text
Input     Output
4 5       14
0 1 0 0
1 2 2
2 3 2
1 3 9
3 4 4
2 4 1
```

Village 2 may have one road only. Villages 1, 3 and 4 connect with costs 4 and 9, and village 2 hangs by its road of cost 1. The total is 14.

## Understand The Problem

- A flooded village may be an end of a route, never a middle stop.
- With more than two villages, a road between two flooded villages can never be used.
- If any dry group or flooded village is left out, print `-1`.

> **Note:** With exactly two villages, both flooded, one road between them is a fine plan.

## Coming Up With The Solution

### Example 1: a flooded village with very cheap roads

Take dry villages 1, 2, 3 and flooded village 4, with roads 1-2 cost 5, 2-3 cost 6, and 4-1, 4-2, 4-3 costing 1, 2 and 3. The plain cheapest plan uses all three roads of village 4 and costs 6, which is not allowed. Our plan is 5 + 6 + 1 = 12.

**Why this example?** The cheap roads tempt you to drive through the flooded village.

### Brute force

Try every set of `n - 1` roads and check it. Only tiny inputs can be done this way.

### Optimal

A route between two dry villages never passes through a flooded one. So the dry villages must be connected using dry roads only: run the usual cheapest-first greedy on them. Each flooded village is a leaf, so it takes exactly one road, to a dry village, and its choice does not affect the others. Take the cheapest. If there is no dry village, only `n = 1` or `n = 2` can work.

## Writing The Solution

Read the input, call `floodPlan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:flooded-villages-only-at-road-run]]

The time complexity is O(m log m) and the extra space is O(n + m).

Common mistake: hanging a flooded village from another flooded one, or forgetting the two-village case.

**Restricted nodes are leaves: solve the rest first, then attach them one by one.**
