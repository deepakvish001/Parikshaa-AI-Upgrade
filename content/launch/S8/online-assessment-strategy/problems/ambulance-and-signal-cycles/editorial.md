## Problem

**Find the first second at which the ambulance can be at junction n.**

```text
Input       Output
4 4         11
1 2 3 2 5
2 4 4 2 5
1 3 6 1 0
3 4 7 1 0
```

Reaching 2 takes 3 seconds. The signal cycle there is 7, so second 3 is red and the next green is at 7. Then 4 more seconds give 11.

## Understand The Problem

- The signal matters only when you enter a road.
- Waiting is free to choose but costs time.
- Times pass the range of `int`.

> **Note:** Reaching a junction sooner is never worse, because you can wait until the later moment anyway.

## Coming Up With The Solution

### Example 1: one signal that is just turning red

A road with `g = 4`, `r = 6`, `len = 2`, reached at second 4. The cycle is 10, and 4 is not below 4, so wait until 10 and arrive at 12.

**Why this example?** It is the exact second where `<` and `<=` give different answers.

### Brute force

Relax all roads in both directions until nothing changes. A long chain listed backwards needs thousands of passes, about 600000000 road checks.

### Optimal

Keep the earliest arrival for each junction and take the smallest waiting one from a heap. For each road compute `x = t mod (g + r)`. If `x < g` leave now, else at `t + g + r - x`. Add `len` and update the neighbour.

## Writing The Solution

Read the input, call `earliestArrival`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ambulance-and-signal-cycles-run]]

The time complexity is O((n + m) log n) and the extra space is O(n + m).

Common mistake: adding only `len`, or using `int` for the time.

**Dijkstra still works when the cost of a road depends on when you arrive, as long as arriving earlier never hurts.**
