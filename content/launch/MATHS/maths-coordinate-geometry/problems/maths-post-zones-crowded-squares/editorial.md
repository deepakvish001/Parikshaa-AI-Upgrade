## Problem

**Find the area covered by at least `k` zones, and the largest depth.**

```text
Input     Output
4 3       1 3
0 0 3 3
2 1 5 4
2 2 4 5
6 0 7 2
```

The first three zones all contain the square from (2,2) to (3,3). The fourth zone is far away. So the depth 3 occurs on exactly 1 square.

## Understand The Problem

- A zone covers the squares with `x1 ≤ x < x2` and `y1 ≤ y < y2`, where `(x, y)` is the lower corner of a square.
- The area of a set of unit squares is how many there are.
- Coordinates are at most 1000, but there can be 40000 zones.

> **Note:** Small coordinates mean the whole map fits in a table of about a million cells.

## Coming Up With The Solution

### Example 1: two overlapping zones on a line

Take one row only, with zones covering columns 0 to 3 and 2 to 5. For zones `[0,4)` and `[2,6)` the marks are +1 at 0 and 2, and -1 at 4 and 6. The running sum reads 1,1,2,2,1,1,0.

**Why this example?** The single row shows that the running sum of the marks is exactly the depth.

### Brute force

Paint each square of each zone. With 40000 zones of a million squares that is 40 billion steps.

### Optimal

In one row, adding 1 to columns `x1` to `x2-1` is the same as writing +1 at `x1` and -1 at `x2` and taking a running sum later. In two dimensions do this for both directions, giving four marks: +1, -1, -1, +1. The four marks cancel outside the rectangle and add up to 1 inside it. Sums can be taken after all zones are written, because addition does not care about order. Then count the cells of depth at least `k` and take the maximum.

## Writing The Solution

Read the input, call `crowdedArea`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-post-zones-crowded-squar-run]]

The time complexity is O(n + W · H) and the extra space is O(W · H).

Common mistake: treating `x2` as covered, which counts zones that only touch as overlapping.

**Mark the corners, then sum once.**
