## Problem

**For each question, count the drones within distance r of a wall or of the wire.**

```text
Input         Output
4 4           2
1 2 2         1
0 0 0 0 0 1   4
1 1 1         1
3 4 0
0 0 5
-2 0 1
1 10 1
2 1
2 5
1 0 1
```

For `1 10 1` the allowed values of `x+2y+2z` are 7 to 13, and two drones have such values. The other three questions give 1, 4 and 1.

## Understand The Problem

- A wall is `a*x+b*y+c*z = d`; only `d` changes between walls.
- The wire is an endless line, not a piece.
- The border counts.

> **Note:** Every value here stays below 2^53, so 64-bit integers are enough and JavaScript numbers stay exact.

## Coming Up With The Solution

### Example 1: a floor and a pole

Take the floor `z = 0` and the pole along the z axis. A drone at (3, 4, 2) is 2 from the floor and 5 from the pole. With r = 4 it counts for the floor and not for the pole.

**Why this example?** It shows the two distances of one point are different numbers, built in different ways.

### Brute force

Test every drone for every question. That is 400 million tests at the largest size, too slow.

### Optimal

For walls, `v = a*x+b*y+c*z` depends on the drone only, and the test is `|v-d| <= r*|n|`, that is `|v-d| <= isqrt(r^2 |n|^2)` since the left side is whole. For the wire, let `w = drone - (px,py,pz)`. The cross product has length `|w| |u| sin`, so dividing by `|u|` gives the distance. Compare `|w x u|^2` with `r^2 |u|^2`. Sort both lists and binary search.

## Writing The Solution

Read the input, call `countNear`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-drones-near-wall-and-wir-run]]

The time complexity is O((n + q) log n) and the extra space is O(n).

Common mistake: taking a square root or dividing before you compare, which moves drones across the border.

**Square and multiply across; then distance questions are integer questions.**
