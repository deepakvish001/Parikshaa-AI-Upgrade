## Problem

**After each truck event, report the bundles of all villages it reaches, and empty them.**

```text
Input     Output
4 3 5     8
5 3 2 7   2
1 2 4     13
2 3 9     0
3 4 2
2 1 4
2 3 1
1 2 6
2 4 9
2 1 0
```

The first truck uses the road of steepness 4 and takes 5 + 3 = 8. The second has power 1 and stays in village 3 with 2 bundles. After village 2 gets 6, the third truck crosses all roads and takes 13. The last one finds nothing.

## Understand The Problem

- The reachable villages depend only on the start and the power.
- Stock changes over time, but the roads do not.
- A total can pass 32 bits.

> **Note:** A road with steepness equal to the power can be used.

## Coming Up With The Solution

### Example 1: a chain of three villages

Take roads 1-2 of steepness 2 and 2-3 of steepness 8, with stock 4, 1, 6. The row is 1, 2, 3 with joints 2 and 8. A truck of power 5 at village 2 takes the run 1, 2, which is 5 bundles. A truck of power 8 then takes the whole row, which holds only 6.

**Why this example?** The second truck covers villages already emptied, so only non-empty ones should cost time.

### Brute force

Search the map for every truck. That is about 15000 searches over 20000 roads, far too slow.

### Optimal

Sort the roads by steepness and merge groups with a disjoint set. Each group keeps a chain of its villages, and a merge glues two chains and writes the steepness at the joint. In the final row every group, for every power, is a block whose joints are all at most the power. Find its ends with a table of range maximums. Keep the positions that hold wood in a sorted set: a truck walks only over those and removes them, and each add puts in at most one, so the total work is small.

## Writing The Solution

Read the input, call `collectWood`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:snow-line-firewood-collection-run]]

The time complexity is O((n + m + q) log n) plus the sorted set and the extra space is O(n log n + m).

Common mistake: emptying by walking the whole block each time, which can again cost n steps for every truck.

**Merge order turns every threshold group into one segment.**
