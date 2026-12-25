## Problem

**Choose a route from 1 to `n` that minimises the worst total time when one road may be closed.**

```text
Input   Output
4 5     7
1 2 1
2 4 1
1 3 3
3 4 3
3 4 4
```

Through town 2, finding road 2-4 closed costs 1 + 1 + 6 = 8. Through town 3 nothing costs more than 7. So he takes the longer first road.

## Understand The Problem

- A closed road is seen only from its end towns.
- After seeing it, the rest is a normal shortest path without that road.
- The plan until then is one fixed route.

> **Note:** The shortest route is not always the plan with the best worst case.

## Coming Up With The Solution

### Example 1: a fast route with a bad backup

From 1, road to 3 takes 1, and 3 to 4 takes 1. Another road 1-4 takes 9. If he finds 3-4 closed at town 3, he returns and drives 9, total 11. The direct road is better: it takes 9, and if it is closed he sees that at town 1 and goes through 3 in 2. So the answer is 9.

**Why this example?** It shows that the point where the closure is found matters.

### Brute force

Try every simple route as the plan and, at every town, every road that may be closed. The number of routes is exponential.

### Optimal

Run Dijkstra from `n` to get `dist` and a tree. At town `u` the only closure that matters is its tree road: `detour[u]` is the distance without it. A detour uses one road `(x, y)` that leaves the subtree of `u`, so it is `dist[x] + w + dist[y] - dist[u]`. Take non-tree roads cheapest first and give their value to all still empty towns on the tree path between `x` and `y`, skipping done ones with DSU. Then run Dijkstra from `n` once more with `value[u] = max(detour[u], w + value[v])`. The key never gets smaller, so Dijkstra is valid.

## Writing The Solution

Read the input, call `worstCaseTime`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:machine-convoy-one-closed-road-run]]

The time complexity is O(m log m) and the extra space is O(n + m).

Common mistake: assuming he knows the closed road before he starts, which gives a smaller and wrong answer.

**Compute the price of bad news at every town, then choose the route around those prices.**
