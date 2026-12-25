## Problem

**Find the earliest minute at which the truck can reach city n when every highway has a timetable.**

```text
Input        Output
4 5          9
1 2 5 0 10
2 4 3 2 4
1 3 2 6 6
3 4 4 7 10
2 3 1 0 1
```

City 2 is reached at minute 5. The convoys to city 4 leave at 2, 6, 10, so he takes minute 6 and arrives at 9. Through city 3 he would arrive at 11.

## Understand The Problem

- `f` is the first departure and `p` is the gap between departures.
- Waiting in a city is free and always allowed.
- A convoy that leaves at the minute of arrival can be joined.

> **Note:** Arriving earlier at a city can never make a later arrival worse, since the truck can wait. This is what keeps Dijkstra correct.

## Coming Up With The Solution

### Example 1: a convoy missed by one minute

A highway has f equal to 2 and p equal to 5, so convoys leave at 2, 7, 12. A truck arriving at minute 7 goes at once. A truck arriving at minute 8 waits until 12. With a ride of 3 minutes they reach the next city at 10 and 15.

**Why this example?** The two cases differ only by one minute, and they test the rounding.

### Brute force

Improve arrival times over all highways until nothing changes. A long line needs thousands of rounds.

### Optimal

Keep the earliest arrival of each city and a min-heap on it. For a highway, the departure is `f` when `now` is at most `f`. Otherwise it is `f` plus `p` times `(now - f)` divided by `p`, rounded up. Add `t` and relax as usual. Use 64 bit numbers, since times add up along long routes.

## Writing The Solution

Read the input, call `earliestArrival`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:convoy-departures-earliest-arr-run]]

The time complexity is O((n + m) log m) and the extra space is O(n + m).

Common mistake: rounding down and then adding one period, which misses a convoy leaving right now.

**If waiting is allowed, a time table only changes how an edge is measured.**
