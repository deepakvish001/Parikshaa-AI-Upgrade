## Problem

**Find the fastest route for a cart that can only turn clockwise.**

```text
Input                     Output
4 4                       90150
1 2 100 0 180000
2 4 50 90000 270000
1 4 100000 45000 225000
2 3 7 30000 200000
```

The cart reaches junction 2 after 100 seconds facing 0. It turns to 90000 and drives 50 seconds, 90150 in all, less than the direct road.

## Understand The Problem

- The time at a junction depends on the direction the cart faces.
- Coming out of a road, the direction is `b + 180000`, taken around the circle.
- At the start any direction is free.

> **Note:** Turning from `x` to a smaller direction goes past 359999 and starts again from 0.

## Coming Up With The Solution

### Example 1: one unit to the left

Take a straight road from 1 to 2, so the cart arrives at 2 facing 0. The next road leaves 2 in direction 359999, one unit to the left. The cart cannot turn left, so it turns right through 359999 units. A road leaving in direction 1 would need 1 second only.

**Why this example?** It shows that the direction of turning matters, and that the cost wraps around the circle.

### Brute force

Keep a state for each arrival and try every road of the junction. A junction with 20000 roads and 20000 arrivals needs 400 million turns.

### Optimal

Turning clockwise passes through every direction in between, and the times add up. So at each junction take all arrival directions and all exit directions and sort them around the circle. Link each point to the next one with the gap as cost, and the last one back to the first. An exit point is also linked, by its road, to the arrival point at the far end with cost `len`. Put arrivals before exits of the same direction, so going straight costs 0. This gives at most 80000 nodes, each with two links, and Dijkstra finishes quickly.

## Writing The Solution

Read the input, call `quickestCart`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:handcart-wheel-turns-only-to-r-run]]

The time complexity is O(m log m) and the extra space is O(n + m).

Common mistake: keeping one best time per junction, or forgetting the link from the last direction back to the first.

**When the cost between choices adds up along an order, chain neighbours instead of connecting all pairs.**
