## Problem

**For each query, find the longest run of consecutive canals on the route that are at least d deep.**

```text
Input       Output
6 5         1
1 1 2 2 3   1
5 3 6 1 4   2
5 6 4       0
5 4 2       0
1 6 2
6 6 1
3 6 5
```

From 5 to 6 the depths along the route are 1, 5, 3, 4. With d = 4 the 1 and the 3 break it, leaving two runs of 1.

## Understand The Problem

- `depth[i]` belongs to the canal from `i` to `parent[i]`.
- The canals of a run must follow one another along the route.
- With `u = v` there is no canal and the answer is `0`.

> **Note:** Depths never change. Only the boat changes, so the order of answering is free.

## Coming Up With The Solution

### Example 1: a run that bends at the top

Take junctions 2 and 3 under 1, junction 4 under 2, with depths 7, 2 and 7 for canals of 2, 3 and 4. From 4 to 3 the depths are 7, 7, 2. For d = 5 the answer is 2. For d = 2 the whole route works and it is 3.

**Why this example?** The same route gives different answers for different boats.

### Brute force

Walk each route and count the current run. A route can have 30000 canals and there are 30000 queries.

### Optimal

For one fixed d every canal is good or bad, and a segment tree can join blocks if each keeps its length, the good run at its start, the good run at its end and the best inside. The best of two joined blocks is also the end run of the first plus the start run of the second. Sort the queries by d from large to small. Before a query, switch on all canals with depth at least d; each is switched on once. Then walk the chain blocks of the route in travel order, carrying only the current end run and the best. On the way up a block is travelled backwards, so its start and end runs swap. The highest junction's own canal is not on the route.

## Writing The Solution

Read the input, call `longestStretch`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:longest-deep-stretch-for-boat-run]]

The time complexity is O((n + q log n) · log n) and the extra space is O(n + q).

Common mistake: treating each chain block alone, so a run is cut where the chain changes.

**When only a threshold changes between queries, sort them and add items once.**
