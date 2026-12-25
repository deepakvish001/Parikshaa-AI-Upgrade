## Problem

**For each well, decide whether it is inside the stepped wall, on it, or outside.**

```text
Input   Output
8 6     IN
0 0     OUT
10 0    IN
10 8    IN
7 8     ON
7 3     OUT
3 3
3 8
0 8
1 5
5 5
5 2
8 6
5 3
12 1
```

(5, 5) lies in the notch: going north from it you meet no wall, so it is outside. (5, 2) meets one wall, the notch floor, so it is inside.

## Understand The Problem

- All walls are east-west or north-south.
- The posts may be given clockwise or counter-clockwise.
- `ON` wins over `IN` and `OUT`.

> **Note:** With 20000 walls and 20000 wells, testing every wall for every well is too slow.

## Coming Up With The Solution

### Example 1: a ray through a corner

In a shape like a plus sign, a ray going north may pass exactly through corners. Count an east-west wall only when the well's x is at its west end or between, never at its east end. Then two walls meeting at one x are counted once together.

**Why this example?** It shows that the ends of walls need a fixed rule.

### Brute force

For every well look at all walls. That is 400 million checks, too slow.

### Optimal

First find the wells on the wall: keep the east-west pieces of each y line and the north-south pieces of each x line sorted, and binary search. For the other wells, the parity of walls crossed by a ray to the north decides. Sweep the wells from west to east. Add a wall when the sweep reaches its west end and remove it at its east end, before answering wells at that x. A Fenwick tree over the y values counts the active walls above the well. Odd means inside.

## Writing The Solution

Read the input, call `placeWells`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:wells-inside-stepped-estate-run]]

The time complexity is O((n + q) log n) and the extra space is O(n + q).

Common mistake: counting both ends of a wall, or checking only corners for the ON case.

**A ray test for many points is a range count done in sweep order.**
