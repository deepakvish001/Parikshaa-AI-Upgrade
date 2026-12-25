## Problem

**Count pairs of gang territories, each the smallest connected part of the tree holding its members, that share a cell.**

```text
Input   Output
7 4     2
1 2
2 3
3 4
2 5
5 6
3 7
2 1 4
2 5 6
2 2 6
1 7
```

Gang 3 meets gangs 1 and 2. No other pair has a common cell, so the answer is 2.

## Understand The Problem

- A territory includes the cells on the way, not only member cells.
- Two gangs are counted once even if they share many cells.
- A single member gives a territory of one cell.

> **Note:** Root the tree at cell 1. A connected part has exactly one highest cell.

## Coming Up With The Solution

### Example 1: a chain of five cells

In the chain 1-2-3-4-5 take gangs {2,5} and {1,3}. Their highest cells are 2 and 1. Cell 2 lies in the second territory, so they meet.

**Why this example?** It shows that looking at the deeper top is enough.

### Brute force

Build each territory and compare every pair. With 10^5 gangs that is about 5 billion pairs.

### Optimal

If two connected parts meet, their common part has a highest cell, and it is the highest cell of one of the two. So count at each top how many territories cover it. To mark one territory, sort its members by visit order, add 1 at each, take 1 at the common ancestor of neighbours, and 1 at the parent of the top. Subtree sums give cover counts. Add cover[top] − 1 for every gang. Two gangs with the same top were counted twice, so remove t(t−1)/2 per cell.

## Writing The Solution

Read the input, call `clashingPairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:gang-territories-that-share-ce-run]]

The time complexity is O((n + S) log n), S is the total gang size and the extra space is O(n).

Common mistake: forgetting the pairs that share a highest cell and counting them twice.

**Charge every meeting pair to one cell: the higher end of their common part.**
