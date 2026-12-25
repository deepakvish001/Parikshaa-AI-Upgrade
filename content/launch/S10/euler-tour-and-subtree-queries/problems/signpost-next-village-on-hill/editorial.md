## Problem

**For every pair, name the first village on the way from u to t.**

```text
Input         Output
7 5           5
1 1 2 2 3 5   1
2 7           5
2 3           4
7 1           3
4 4
1 6
```

Village 7 lies below village 5, which lies below village 2, so from 2 toward 7 the answer is 5. Village 3 is not below 2, so the walk goes up to 1. From 7 toward 1 it goes up to 5. When the two villages are the same the answer is that village. Village 6 is under 3, so from 1 toward 6 it is 3.

## Understand The Problem

- `parent[v]` is the next village from `v` toward village 1.
- A query has a start `u` and a target `t`.
- The answer is a neighbour of `u`, or `u` itself when `t = u`.

> **Note:** Only one road out of u leads to t: either up, or down into exactly one child.

## Coming Up With The Solution

### Example 1: a fork with a long branch

Take roads 2-1, 3-1, 4-3, 5-4. Stand at 1 and go to 5. Village 5 lies in the block of child 3, so the first step is 3. Stand at 3 and go to 2: 2 is not below 3, so go up to 1.

**Why this example?** One query goes down and one goes up, which are the only two cases there are.

### Brute force

Search the tree from t and see from which village u is reached. Each query costs n steps, about 2.5 billion in total.

### Optimal

Walk the tree once in depth first order and note each entry time and subtree size. Then t is below u exactly when its entry time is inside the block of u. If it is not, answer parent[u]. If it is, the children of u split that block into consecutive pieces in entry order, so binary search for the last child entered no later than t.

## Writing The Solution

Read the input, call `nextVillages`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:signpost-next-village-on-hill-run]]

The time complexity is O(n + q log n) and the extra space is O(n).

Common mistake: walking up from t until the parent is u. On a road like one long line this is as slow as the brute force, and scanning all children of u is slow at a big junction.

**Entry times turn "which branch holds t?" into a binary search.**
