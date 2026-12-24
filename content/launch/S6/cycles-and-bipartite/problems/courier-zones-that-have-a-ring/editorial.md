## Problem

**Count the zones of the route network that contain a ring.**

```text
Input   Output
7 5     1
1 2
2 3
3 1
4 5
6 7
```

Hubs 1, 2 and 3 can be driven in a circle, so their zone counts. The other two zones are single routes, where a van can only go and return on the same route.

## Understand The Problem

- A zone is one connected part of the graph.
- A ring may not use a route twice, so going and coming back on one route is not a ring.
- A zone with several rings adds only 1.

> **Note:** We do not need to find the ring itself. Counting is enough.

## Coming Up With The Solution

### Example 1: a ring with a tail

Take 4 hubs with routes 1-2, 2-3, 3-1 and 3-4. Starting at hub 1 we reach all 4 hubs. Their route counts are 2, 2, 3 and 1, which add to 8. That is 4 routes for 4 hubs, so the zone has a ring and the answer is 1.

**Why this example?** The tail hub has only one route, yet the zone still counts. The test is about the whole zone, not about each hub.

### Brute force

Remove each route in turn and see whether its two ends still reach each other. With 60000 routes and a walk for each, that is billions of steps.

### Optimal

A connected group of `k` hubs needs `k - 1` routes to hold together, and with exactly that many it is a tree with no ring. One more route between two of its hubs closes a ring. So walk each zone once, count hubs and add up the routes at every hub. Each route is seen from both ends, so the zone has a ring when that sum is at least `2 × hubs`.

## Writing The Solution

Read the input, call `ringZones`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:courier-zones-that-have-a-ring-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: counting `routes - hubs + 1` for each zone and adding it up. That counts spare routes, not zones.

**A connected part has a cycle exactly when it has at least as many edges as nodes.**
