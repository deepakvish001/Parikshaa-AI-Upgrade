## Problem

**Find the cheapest ride where each street has a gear and changing gears costs their difference.**

```text
Input      Output
3 3        12
1 2 5 4
2 3 9 4
1 3 1 20
```

The route through junction 2 costs 4 + 4 + 4 = 12, the direct street costs 20.

## Understand The Problem

- The first gear is free.
- Only gears of streets at a junction matter there.

> **Note:** The answer can reach about 4 billion, so use a 64-bit integer.

## Coming Up With The Solution

### Example 1: two ways into one junction

Junction 2 is reached by a gear 1 street in 1 second or by a gear 100 street in 5 seconds. The next street needs gear 100 and takes 1. The first way costs 1 + 99 + 1 = 101, the second 5 + 1 = 6.

**Why this example?** The earliest arrival at a junction is not the best one.

### Brute force

Store a time for every street used and try each next street. At a junction with 40000 streets this is billions of checks.

### Optimal

A point is a junction with a gear used there. A street links its two points with its riding time. Inside a junction, sort the gears and link neighbours with their difference in both directions, since a change from a to c equals a to b to c when b lies between. That gives at most about 2m points and 3m links. Start Dijkstra with 0 at every point of junction 1 and stop at the first point of junction n.

## Writing The Solution

Read the input, call `fastestRide`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cargo-bike-street-gear-changes-run]]

The time complexity is O(m log m) and the extra space is O(m).

Common mistake: keeping only one best time per junction and forgetting the gear.

**A cost of |a - b| between many things needs only links between neighbours in sorted order.**
