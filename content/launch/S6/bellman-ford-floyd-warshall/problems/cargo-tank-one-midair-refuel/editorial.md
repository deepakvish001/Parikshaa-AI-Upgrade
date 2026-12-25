## Problem

**Find the smallest tank for each trip when one leg of the trip is free of the limit.**

```text
Input     Output
4 3 3     500
1 2 500   -1
2 3 900   400
3 4 400
1 4
4 1
2 4
```

The only route 1, 2, 3, 4 has legs 500, 900 and 400. The tanker covers 900, so the largest remaining leg, 500, is the answer.

## Understand The Problem

- The tank limits each leg alone; lengths are never added.
- Exactly one leg may be excused, and you choose it.
- A trip with a single leg needs no tank at all.

> **Note:** The route that is best without the tanker need not be the best with it, so you cannot just drop the longest leg of one fixed route.

## Coming Up With The Solution

### Example 1: the tanker changes the route

Take legs 1 to 2 of 30, 2 to 3 of 30 and 1 to 3 of 800. Without the tanker the answer is 30. With it, the direct leg is free and the answer is 0.

**Why this example?** The best route with the tanker is the one that was worst without it.

### Brute force

For every trip try tank sizes from small to large and search the network each time, remembering whether the tanker is used. It is far too slow for 1000 trips.

### Optimal

Let d[x][y] be the smallest possible longest leg from x to y. The usual three loops build it, joining two halves with max and choosing with min. A trip with the tanker on leg u to v is a route from a to u, then that leg, then a route from v to b. It needs a tank of max(d[a][u], d[v][b]). Try all m legs and keep the smallest. If no leg works, b cannot be reached.

## Writing The Solution

Read the input, call `smallestTanks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cargo-tank-one-midair-refuel-run]]

The time complexity is O(n³ + q · m) and the extra space is O(n² + m).

Common mistake: adding lengths out of habit, or forgetting that d[x][x] is 0, which is what lets the free leg be the first or the last one.

**Fix the one special edge and the two sides become ordinary table lookups.**
