## Problem

**Find the cheapest series of rides of length a or b that ends exactly at stop n.**

```text
Input           Output
7 2 3           9
1 4 6 2 8 9 3
```

The rides 0 to 2, 2 to 4 and 4 to 7 cost 4 + 2 + 3 = 9.

## Understand The Problem

- `fee[i]` is paid when you get down at stop `i`.
- A ride covers exactly `a` or `b` stops.
- Stop 0 costs nothing.

> **Note:** Some stops can never be reached. They must not look cheap in the table.

## Coming Up With The Solution

### Example 1: rides of 3 and 5 stops

Take n = 8 with a = 3 and b = 5, and fees of 1 everywhere. Stops 3 and 5 cost 1, stop 6 costs 2, stop 8 is reached from 5 or 3 and costs 2. Stops 1, 2, 4 and 7 stay unreached.

**Why this example?** Many stops are unreachable here, so the handling of infinity matters.

### Brute force

Try every order of rides from stop 0 and keep the cheapest finished one. The number of orders grows exponentially when `a` is small.

### Optimal

The last ride into stop `i` started at `i - a` or `i - b`. So the cheapest cost of stop `i` is its fee plus the smaller of those two costs. Set `cost[0] = 0` and every other stop to infinity, then fill from left to right. A start below stop 0 is skipped, and a stop with both starts at infinity stays at infinity. At the end print `cost[n]`, or -1 if it is still infinity.

## Writing The Solution

Read the input, call `cheapestTrip`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:auto-rides-two-lengths-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: picking the cheaper next stop greedily, or leaving unreached stops at 0.

**For reachability and minimum cost together, give impossible states the value infinity.**
