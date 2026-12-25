## Problem

**Find the earliest minute at the terminal with shuttles that leave on a fixed beat.**

```text
Input   Output
4 2     11
10 3
1 2 4
5 20
7 3
2 3 4
2 2
```

Route 1 gets the guest to stop 2 at minute 5. Route 2 passes stop 2 at minutes 0, 7, 14, so the guest leaves at 7 and is at stop 4 at 11.

## Understand The Problem

- Arriving earlier is never worse, since waiting is allowed.
- A shuttle passes the i-th stop at `o + m·p`, with m starting at 0.
- The minutes can pass 32 bits.

> **Note:** No shuttle passes a stop before its offset, because none left before minute 0.

## Coming Up With The Solution

### Example 1: a route that is worth leaving

Route A goes 1, 2, 3 with period 20 and legs 3 and 30. Route B goes 2, 3 with period 10 and a leg of 4. You are at stop 2 at minute 3. Staying gives 33. Route B leaves at 10 and gives 14.

**Why this example?** It shows that riding and changing must both be possible.

### Brute force

Sweep all routes again and again until nothing improves. A long route that improves slowly needs many sweeps.

### Optimal

The time at a stop only helps if it is smaller, so Dijkstra works. Add a node for every place in every route, meaning you sit in that shuttle there. From a stop you board the next shuttle: `o + ceil((t-o)/p)·p`, never below `o`. From an on-board node you get off for free or ride one leg.

## Writing The Solution

Read the input, call `earliestArrival`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:airport-shuttles-that-leave-on-run]]

The time complexity is O((n + L) log(n + L)) and the extra space is O(n + L).

Common mistake: rounding the time up to a multiple of p and forgetting the offset o.

**When staying and changing cost differently, give them different states.**
