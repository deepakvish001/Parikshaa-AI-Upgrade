## Problem

**Count the lattice points inside the wall polygon that are neither inside the pond nor on its edge.**

```text
Input   Output
4       16
0 0
6 0
6 6
0 6
4
2 2
4 2
4 4
2 4
```

The square wall of side 6 has 25 points inside. The pond of side 2 takes away 9 of them, which leaves 16.

## Understand The Problem

- Points on the wall or on the pond edge get no plant.
- The pond never touches the wall.
- Corners can go clockwise or anticlockwise.

> **Note:** Twice the area can reach 8·10^16. Use 64-bit numbers, and BigInt in JavaScript.

## Coming Up With The Solution

### Example 1: a square in a square

Take a wall square of side 4 and a pond with corners (1,1), (3,1), (1,3). Wall: area 16, border 16, so inside = 16 − 8 + 1 = 9. Pond: area 2, border 6, so inside = 2 − 3 + 1 = 0. Plants = 9 − 0 − 6 = 3.

**Why this example?** It shows that the pond takes away its edge points too.

### Brute force

Test every point of the bounding box against both polygons. A box of side 2·10^8 holds 4·10^16 points, so this never ends.

### Optimal

Pick's theorem: for a simple lattice polygon A = I + B/2 − 1. A lattice triangle with no other lattice point has area 1/2, so the formula holds for it, and it stays true when two polygons are glued along a side, so it holds for all of them. Get 2A by the shoelace sum and B by adding gcd(|dx|,|dy|) over the sides. Then I = (2A − B + 2)/2. Plants are I(wall) − I(pond) − B(pond). The +2 terms cancel, giving (2A1 − B1 − 2A2 − B2)/2.

## Writing The Solution

Read the input, call `countPlants`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-courtyard-plants-around-run]]

The time complexity is O((n + m) log C) and the extra space is O(n + m).

Common mistake: subtracting only I(pond), so that plants stand on the edge of the pond.

**Pick turns counting points into computing area and a few gcds.**
