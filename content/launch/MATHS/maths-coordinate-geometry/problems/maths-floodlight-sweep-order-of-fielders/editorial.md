## Problem

**List the fielders in the order a clockwise turning beam meets them.**

```text
Input     Output
6         6 2 3 5 4 1
0 0 0 1
-3 0
0 5
2 2
0 -1
4 0
0 2
```

The beam starts upward. Fielders 6 and 2 are there, 6 nearer. Then come 3, 5, 4 and 1.

## Understand The Problem

- Clockwise from up goes to the right first.
- Equal directions: nearer first, then the smaller number.
- A fielder exactly behind the start is found at half a round.

> **Note:** The cross product `p.x·q.y − p.y·q.x` is negative when `q` is a clockwise turn (less than 180°) from `p`.

## Coming Up With The Solution

### Example 1: the four sides

Lamp at (0,0), start (1,0), fielders (0,1), (0,-1), (-1,0). The beam starts right. Fielder 2 is below, so its turn value is positive: half 0. Fielder 3 is behind, with turn 0 and dot -1: half 1. Fielder 1 is above: half 1. In half 1, cross((-1,0), (0,1)) = -1, so 3 is before 1. The order is 2 3 1.

**Why this example?** It uses the ray behind the start, where the halves are easy to get wrong.

### Brute force

Turn each fielder into an exact fraction that rises with the angle and sort those. It is correct, but the fractions are slow.

### Optimal

A cross product orders two directions only when they differ by less than 180°. So first split the round into `[0°, 180°)` and `[180°, 360°)` from the start, using the signs of cross and dot with `s`. Inside one half any two differ by less than 180°, so the cross sign is a true order. Values stay below 2·10^18 and fit in 64 bits.

## Writing The Solution

Read the input, call `sweepOrder`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-floodlight-sweep-order-o-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: using `atan2`: the directions (m, m−1) and (m−1, m−2) with m near 5·10^8 give the same double.

**Split into halves, then let the cross product decide.**
