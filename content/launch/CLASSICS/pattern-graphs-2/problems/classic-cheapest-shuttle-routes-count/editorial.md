## Problem

**Count the routes from venue 1 to venue n with the smallest total time, modulo 1000000007.**

```text
Input   Output
4 4     2
1 2 2
1 3 1
2 4 2
3 4 3
```

Venue 4 is reached through venue 2 in 2 + 2 seconds and through venue 3 in 1 + 3 seconds. Both make 4, so there are two fastest routes.

## Understand The Problem

- Roads work in both directions.
- Two routes differ when their venue sequences differ.
- Times reach about 20000 billion seconds, which needs more than 32 bits.

> **Note:** The modulo applies to the count only, never to the time.

## Coming Up With The Solution

### Example 1: a fork followed by a single road

Take roads 1 to 2 and 1 to 3 of 5 seconds, roads 2 to 4 and 3 to 4 of 5 seconds, and road 4 to 5 of 2 seconds. Venues 2 and 3 get time 5 and count 1. Venue 4 gets time 10, first with count 1, then the tie adds 1 and it has 2. Venue 5 gets time 12 and copies the count 2.

**Why this example?** The tie is at venue 4, not at the last venue. It shows that counts must be carried forward.

### Brute force

Walk every route that repeats no venue and compare the totals. The number of routes grows exponentially, so it fails beyond a few dozen venues.

### Optimal

Dijkstra takes venues in increasing order of time. When a venue leaves the queue, every faster neighbour has already been handled, so its count is complete. For each road, a strictly smaller total replaces both time and count. An equal total adds the count, modulo 1000000007. Skip queue entries that are out of date. In JavaScript the sum of two counts is about 2 billion, so reducing after every addition keeps it exact.

## Writing The Solution

Read the input, call `countRoutes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-cheapest-shuttle-route-run]]

The time complexity is O((n + m) log n) and the extra space is O(n + m).

Common mistake: pushing a venue again on a tie, which passes its count on twice.

**Shortest distance decides which routes count; a second array remembers how many.**
