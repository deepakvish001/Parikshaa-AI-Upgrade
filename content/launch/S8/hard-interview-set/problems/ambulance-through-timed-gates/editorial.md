## Problem

**Find the earliest minute to reach junction n when each road can be crossed only while its gate stays open.**

```text
Input       Output
4 5         8
1 2 4 5 5
1 3 2 2 3
3 2 3 4 1
2 4 3 3 4
3 4 6 8 2
```

The ambulance reaches junction 3 at minute 2 and enters the road to 4 at once. The crossing ends at minute 8, the moment the gate closes, which is allowed.

## Understand The Problem

- The gate cycle starts at minute 0 for every road.
- The whole crossing must be inside one open period.
- Waiting at junctions is free and unlimited.

> **Note:** A road with `w > g` can never be used.

## Coming Up With The Solution

### Example 1: a wait at one gate

A road takes 3 minutes; its gate is open 5 and closed 2. Reaching it at minute 4, p = 4 and 4 + 3 > 5, so wait until minute 7 and arrive at 10. Reaching it at minute 2, enter at once and arrive at 5.

**Why this example?** It shows that arriving later can cost a whole cycle.

### Brute force

Improve times through all roads until nothing changes. On a long route this takes as many rounds as there are junctions.

### Optimal

Waiting is allowed, so getting somewhere earlier is never worse. This is what Dijkstra needs. Take the junction with the smallest time. For each road compute the first allowed start: now if `(t mod c) + w ≤ g`, otherwise the start of the next cycle. Add `w` and improve the neighbour.

## Writing The Solution

Read the input, call `earliestArrival`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ambulance-through-timed-gates-run]]

The time complexity is O((n + m) log n) and the extra space is O(n + m).

Common mistake: checking only that the gate is open when you enter, or using less than instead of at most.

**If waiting is allowed and time only moves forward, Dijkstra still works; only the edge cost depends on the clock.**
