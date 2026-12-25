## Problem

**Find how many buoys are in the longest run of strictly growing depths along the line.**

```text
Input       Output
5 3         3
7 9 2 4 5
2 5 1 0 4
```

The ropes give the order 3, 1, 2, 5, 4. The depths are 2, 7, 9, 5, 4. The run 2, 7, 9 has three buoys, and nothing later grows.

## Understand The Problem

- `head` is where the walk starts, and `next[i] = 0` is where it stops.
- The buoy numbers are only names. The order comes from the ropes.
- Equal depths break a run.

> **Note:** You never need to copy the line into a new list. Three variables are enough.

## Coming Up With The Solution

### Example 1: two short climbs

Take depths 4, 6, 3, 5, 8 in line order. The run is 1 at 4, becomes 2 at 6, drops to 1 at 3, then 2 at 5 and 3 at 8. The best value is 3.

**Why this example?** The second climb is longer than the first, so keeping only the first run would give a wrong answer.

### Brute force

Copy the depths in line order and try each start, going forward while depths grow. On a fully rising line of 100000 buoys this takes about 5 billion steps.

### Optimal

Walk the line once from `head`. At each buoy, if its depth is greater than the previous one, add 1 to the run. Otherwise set the run to 1. Update the best run and remember this depth.

## Writing The Solution

Read the input, call `deepestRun`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:longest-deepening-run-of-buoys-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: reading the depths array from left to right. The line is defined by the ropes, so follow `next`.

**A best stretch on a list needs only the previous value and two counters.**
