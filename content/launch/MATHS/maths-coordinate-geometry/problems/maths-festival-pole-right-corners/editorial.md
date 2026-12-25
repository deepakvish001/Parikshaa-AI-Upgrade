## Problem

**Count the right-angled triangles and find the pole that is the corner of the most of them.**

```text
Input   Output
4       4 1 1
0 0
2 0
0 2
2 2
```

The poles form a square of side 2. At each corner the two sides of the square are at 90 degrees, so there are 4 triangles and every pole has 1.

## Understand The Problem

- A triangle has at most one right angle, so counting by corner counts each triangle once.
- The arm from the corner to a pole is the pair `(dx, dy)`. Two arms are at 90 degrees when `dx1*dx2 + dy1*dy2 = 0`.
- Coordinates are large, so decimals are not safe.

> **Note:** A quarter turn changes the pair `(dx, dy)` into `(-dy, dx)`, and it stays made of integers.

## Coming Up With The Solution

### Example 1: three arms from one pole

From one pole the arms are (2,4), (-6,3) and (5,0). Reduced they are (1,2), (-2,1) and (1,0). Turning (-2,1) once clockwise gives (1,2). So the first two arms share a result, one with 0 turns and one with 1 turn: one right angle. The third arm has no partner.

**Why this example?** The two perpendicular arms have different lengths, so only the reduced form shows the match.

### Brute force

For each pole try every pair of other poles and test the dot product. That is about 860 million tests for 1200 poles, too slow.

### Optimal

Fix the corner. Reduce each arm by the gcd of `dx` and `dy`, so every ray has one name. Turn it by quarter turns until `dx > 0` and `dy >= 0`, and keep the parity of the turns. Two rays differ by 90 degrees exactly when their names differ by 1 or 3 quarter turns, that is, the same first-quadrant pair and different parity. So a group with `e` even and `o` odd rays gives `e * o` triangles. Adding over groups counts each pair once, and adding over corners counts each triangle once. The cost is O(n^2 log n).

## Writing The Solution

Read the input, call `rightCorners`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-festival-pole-right-corn-run]]

The time complexity is O(n^2 log n) and the extra space is O(n).

Common mistake: comparing slopes as decimal numbers, or forgetting to divide by the gcd.

**Perpendicular means a quarter turn, and a quarter turn keeps integers exact.**
