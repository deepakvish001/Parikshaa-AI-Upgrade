## Problem

**Find the shortest path that stays on the outlines of the circles.**

```text
Input    Output
3        24.980915448
0 0 5
8 0 5
16 0 5
```

Grooves 1 and 2 meet at (4, 3) and (4, −3). Grooves 2 and 3 meet at (12, 3) and (12, −3). The walk over the top has length about 24.98.

## Understand The Problem

- A groove is only the outline, never the inside of the circle.
- Touching grooves meet in one point, and the ant may change there.
- A groove inside another one, without touching it, does not connect to it.

> **Note:** The ant may walk either way round a groove.

## Coming Up With The Solution

### Example 1: two grooves that cross

Take grooves with radius 5 at (0, 0) and (6, 0). They meet at (3, 4) and (3, −4). From (5, 0) the ant walks about 4.64 to (3, 4). On groove 2 it continues over the far side of (6, 0) to (11, 0).

**Why this example?** It shows that the path changes circles only at meeting points.

### Brute force

Join every two points of the same circle by the shorter arc and relax all edges again and again. This gives about millions of edges for 200 grooves.

### Optimal

Between two meeting points the ant has no choice, so make the meeting points the nodes. Two circles meet when `(r − s)² ≤ d² ≤ (r + s)²`, a test with integers only. The two points come from the distance along the line of centres and a height `√(4d²r² − (d² + r² − s²)²)`, which is exactly 0 when they touch. Find the angle of each point on both circles. On each circle sort by angle and join only neighbours, the last with the first too. There are under 40000 nodes and each has at most 4 edges. Run Dijkstra.

## Writing The Solution

Read the input, call `shortestWalk`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ant-on-carved-circle-grooves-run]]

The time complexity is O(n^2 log n) and the extra space is O(n^2).

Common mistake: forgetting touching circles, joining nested circles, or walking only one way round.

**For walking on curves, cut every curve at its meeting points and you have a graph.**
