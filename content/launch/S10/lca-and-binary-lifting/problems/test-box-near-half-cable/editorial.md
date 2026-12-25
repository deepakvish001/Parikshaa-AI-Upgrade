## Problem

**For each report, find the pole of the route from u to v whose two cable distances are closest.**

```text
Input   Output
4 3     3
1 2 3   2
2 3 4   3
4 1
2 2
1 4
```

The first report has a route of 9 metres. Walking from pole 4 the distances are 0, 4, 7 and 9. Twice the distance is nearest to 9 at pole 3.

## Understand The Problem

- `parent` and `length` describe the single cable above each pole.
- Distance is counted in metres of cable, not in number of cables.
- A tie goes to the pole nearer to `u`, so `u v` and `v u` may give different poles.

> **Note:** The total of the route is dist[u] + dist[v] - 2 · dist[top], where top is the lowest common ancestor.

## Coming Up With The Solution

### Example 1: a half point inside a long cable

Take a line 1, 2, 3 with cables of 10 and 4 metres, and the report 3 1. The route is 14 metres. From pole 3 the distances are 0, 4, 14. The half is 7. Pole 2 is 3 metres short of it and pole 1 is 7 past it, so pole 2 wins.

**Why this example?** The half point is not a pole. We must look at the pole on each side of it.

### Brute force

List all poles of the route, add up the cables and keep the best pole. One report can have 40000 poles, and 30000 reports give over a billion steps.

### Optimal

Distances along the route only grow, so only the two poles around the half matter. If the climb from u to the top is at least half the route, the half is on that climb, else it is on the climb from v. From that end, jump with 2^k steps while twice the distance walked is at most the total. Compare the pole reached with its parent. On a tie, the u side keeps the lower pole and the v side takes the parent.

## Writing The Solution

Read the input, call `testPoles`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:test-box-near-half-cable-run]]

The time complexity is O((n + q) log n) and the extra space is O(n log n).

Common mistake: stopping at the last pole before the half without looking at the next one.

**A path in a tree is two climbs, and a monotone distance lets you jump.**
