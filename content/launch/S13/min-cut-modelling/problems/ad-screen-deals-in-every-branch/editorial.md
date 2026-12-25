## Problem

**For every branch, find the best deals minus the cost of their screens.**

```text
Input         Output
6 5           22 1 11 1 0 0
1 1 2 4 3
3 6 5 4 1 2
2 1 10
5 4 6
2 1 9
3 3 11
6 3 7
```

Branch 3 pays 7 and gets 18, so 11. Branch 2 earns 1 with stations 4 and 5. Branch 1 adds stations 1 and 2 for 9 and gets 19 more, so 22.

## Understand The Problem

- A station is paid once, even if many deals use it.
- A deal counts for branch `x` only if its last station `u` is inside the branch.
- Buying nothing is allowed, so no answer is below 0.

> **Note:** The managers plan separately, but one pass over the tree can answer all of them.

## Coming Up With The Solution

### Example 1: costs 5, 0, 5 on a line

Take the line 1 - 2 - 3 with costs 5, 0, 5. Deal A is only station 3 and pays 5, deal B goes from 3 to 1 and pays 5. Station 3 pays A fully, then station 1 pays B fully. Nothing is left, so all profits are 0.

**Why this example?** If station 3 paid B first, A would keep 5, and the answer would be wrong.

### Brute force

All sets of stations are 2^30000. A real flow network needs an edge for each deal and station, up to 9 · 10^8.

### Optimal

By the minimum cut, best profit = all payments minus the maximum flow from stations to deals. So it is what the deals keep. Build this flow by hand: go from the far stations to the centre and hold the waiting deals in a heap. A station pays the deal whose last station is nearest, because the others can wait longer. After station `x`, a deal with `u = x` keeps its rest. Deals inside a branch always go first, so the same flow is best for every branch at once: add the rests upwards. Merge the smaller heap into the larger one.

## Writing The Solution

Read the input, call `bestBranches`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ad-screen-deals-in-every-branc-run]]

The time complexity is O((n + m) · log^2 m) and the extra space is O(n + m).

Common mistake: paying the biggest deal first. Only the end of a deal matters.

**When a flow network is a tree, look for a greedy that builds the flow without the network.**
