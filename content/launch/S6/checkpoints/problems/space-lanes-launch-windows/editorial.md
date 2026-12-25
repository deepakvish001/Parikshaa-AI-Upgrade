## Problem

**Find the earliest minute on the last planet when each lane starts only at multiples of its period.**

```text
Input      Output
3 3        8
1 2 4 1
2 3 3 5
1 3 20 1
```

Planet 2 is reached at minute 4. The next lane starts at multiples of 5, so it starts at 5 and lands at 8.

## Understand The Problem

- The wait happens before the flight, never during it.
- If the current minute is already a multiple of `p`, there is no wait.
- Lanes work in both directions.

> **Note:** A path with fewer lanes or less flying time can still be slower because of the waits.

## Coming Up With The Solution

### Example 1: two hops with a wait

Take lanes 1-2 with t = 3, p = 1 and 2-3 with t = 2, p = 4. You land on planet 2 at 3, wait to 4, and land on planet 3 at 6.

**Why this example?** It shows that the cost of a lane depends on the minute you reach it.

### Brute force

Go over all lanes again and again and improve arrival times until nothing changes. In a long chain listed backwards this needs about n rounds.

### Optimal

Arriving earlier can never make you leave later, so the usual Dijkstra order is right. Pop the planet with the smallest time `d`; for each lane compute the first multiple of `p` that is at least `d`, add `t`, and keep it if it is smaller.

## Writing The Solution

Read the input, call `earliestArrival`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:space-lanes-launch-windows-run]]

The time complexity is O((n + m) log n) and the extra space is O(n + m).

Common mistake: rounding the landing time instead of the start time.

**When waiting is free, Dijkstra still works with time-dependent edges.**
