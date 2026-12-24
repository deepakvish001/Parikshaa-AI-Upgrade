## Problem

**Find the smallest number of rides between two different counter islands.**

```text
Input   Output
6 5 2   5
1 6
1 2
2 3
3 4
4 5
5 6
```

The counters are at the two ends of a line of six islands. Going from one to the other takes 5 rides, and there is no other pair.

## Understand The Problem

- Only pairs of counter islands matter, but the path may pass through any island.
- A route works both ways.
- One counter means there is no pair, so the answer is `-1`.

> **Note:** On the shortest path between the closest two counters, the islands near one end are owned by one counter and the rest by another. So some route on it joins two owners.

## Coming Up With The Solution

### Example 1: a ring with two counters

Take a ring of 5 islands with counters at 1 and 3. Island 2 goes to counter 1. Island 4 goes to counter 3 and island 5 to counter 1. The route 2-3 gives 2, and the route 4-5 gives 3. The smallest is 2.

**Why this example?** Two routes join the two owners, and they give different totals.

### Brute force

Search from every counter and look for the nearest other one. With 25000 counters and 50000 islands this is over 1 billion steps.

### Optimal

Put all counters in one queue with distance 0, each owning itself. A new island copies the owner of the island that found it, so `d` is its distance to the nearest counter. Then check every route. If its ends have different owners, `d[u] + 1 + d[v]` is a real walk between two counters. The smallest such value is the answer.

## Writing The Solution

Read the input, call `closestCounters`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-closest-ticket-counter-isl-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: stopping the search at the first route that joins two owners. A route checked later can be one ride shorter.

**Let all sources spread once, then judge the borders between them.**
