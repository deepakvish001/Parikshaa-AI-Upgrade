## Problem

**Find the cheapest trip when only the K highest tolls of the trip are charged.**

```text
Input   Output
5 5 2   6
1 2 3
2 3 2
3 4 3
4 5 1
1 5 7
```

The long route pays 3 + 3 = 6, while the direct road costs 7, so the answer is 6.

## Understand The Problem

- The price depends on the whole route, not on a running sum.
- A route with at most K roads pays every toll.
- Driving a loop can never make the trip cheaper.

> **Note:** A normal shortest path fails here, because the cost of a road depends on the other roads of the route.

## Coming Up With The Solution

### Example 1: three small hops against one big road

Let K = 1. The hops have tolls 5, 5, 5 and the direct road has toll 8. The hops cost 5 because only the highest toll is paid. With L = 5 every hop is free and the total is 5.

**Why this example?** It shows that the route with the larger sum can be the cheaper one.

### Brute force

Walk every route and add its K largest tolls. The number of routes is exponential, so it is useless for 500 cities.

### Optimal

For any L, K·L plus the sum of max(0, w - L) over a route is at least the sum of its K largest tolls, and it is equal when L is the K-th largest toll, or 0 for a short route. So take the minimum over L of the shortest path with costs max(0, w - L), plus K·L. Only 0 and the toll values are needed.

## Writing The Solution

Read the input, call `cheapestTrip`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:route-charging-only-costliest-run]]

The time complexity is O(m · m log n) and the extra space is O(n + m).

Common mistake: forgetting L = 0, which a route with fewer than K roads needs.

**A sum of the K largest values becomes easy once you guess the K-th value.**
