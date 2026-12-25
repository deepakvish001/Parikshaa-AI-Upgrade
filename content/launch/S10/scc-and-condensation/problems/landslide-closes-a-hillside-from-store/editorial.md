## Problem

**For every village, count the villages in all hillsides that every route from the store to it must cross.**

```text
Input   Output
6 7     1 2 2 3 3 0
1 2
1 3
2 4
3 4
4 5
5 4
6 5
```

Village 4 has two separate ways in, so only its own hillside {4, 5} and the store's matter, 3 villages.

## Understand The Problem

- A hillside is a strongly connected component.
- Closing a hillside removes one point of the condensation, which has no loops.
- Tracks that start at villages the store cannot reach change nothing.

> **Note:** The hillsides that cut off one village always form a single chain from the store down to it.

## Coming Up With The Solution

### Example 1: a split that joins again

Take tracks 1 to 2, 2 to 3, 2 to 4, 3 to 5 and 4 to 5, with every village alone. Both ways into 5 pass village 2. So 5 is cut off by 1, 2 and itself, and its number is 3.

**Why this example?** The meeting point is not the store, and it is not a direct feeder.

### Brute force

Close each hillside in turn and search from the store. With 40000 hillsides this takes billions of steps.

### Optimal

Condense the reachable part. Tarjan closes components from the bottom up, so going from the last one to the first is a topological order. A point must be crossed to reach c exactly when it lies on the chain of every feeder of c. So the parent of c is the lowest common ancestor of its feeders in the tree built so far. Jump pointers find it in logarithmic time as points are added one by one. The number of c is the parent's number plus the size of c.

## Writing The Solution

Read the input, call `cutOff`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:landslide-closes-a-hillside-fr-run]]

The time complexity is O((n + m) log n) and the extra space is O(n + m).

Common mistake: walking up one parent at a time, or letting unreachable villages act as feeders.

**In a graph without loops, the parent in the dominator tree is the LCA of the predecessors.**
