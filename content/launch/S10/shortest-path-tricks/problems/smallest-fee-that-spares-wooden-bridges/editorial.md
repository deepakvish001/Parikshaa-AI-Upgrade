## Problem

**Find the smallest fee on wooden bridges so that every cheapest route crosses at most K of them.**

```text
Input     Output
4 4 1     4
1 2 2 1
2 4 2 1
1 3 5 0
3 4 5 0
```

The route over villages 1, 2, 4 costs 4 + 2x with 2 bridges, the other costs 10 with none. Only from x = 4 on is the second one strictly cheaper.

## Understand The Problem

- The fee is added once for each wooden bridge crossed.
- Equal cost is dangerous: the driver may pick any cheapest route.
- `-1` means that even a huge fee leaves too many bridges, or that there is no route.

> **Note:** A route that repeats a village is never cheapest, because every length is at least 1.

## Coming Up With The Solution

### Example 1: two ways with a tie

One way has length 6 and 3 bridges, another length 14 and 1 bridge, and K is 1. They cost 6 + 3x and 14 + x. At x = 4 both cost 18, so 3 bridges are still possible. The answer is 5.

**Why this example?** The answer sits one step after the tie, which is where careless tie handling fails.

### Brute force

List all routes and try fee after fee. The number of routes grows exponentially, so this works only for a handful of villages.

### Optimal

Take two fees x < y. A cheapest route at y cannot have more bridges than the worst cheapest route at x, because adding fee hurts routes with more bridges more. So the check "at most K" is false first and true later, and we can binary search. A fee larger than the sum of all lengths already forces the fewest bridges, so it is a safe upper end. For one fee, run Dijkstra on pairs: smaller cost first, then more bridges.

## Writing The Solution

Read the input, call `smallestFee`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:smallest-fee-that-spares-woode-run]]

The time complexity is O(m · log m · log S), S is the sum of all lengths and the extra space is O(n + m).

Common mistake: keeping, among equal costs, the route with fewer bridges or the one found first.

**When the question says "every shortest path", break ties toward the worst case.**
