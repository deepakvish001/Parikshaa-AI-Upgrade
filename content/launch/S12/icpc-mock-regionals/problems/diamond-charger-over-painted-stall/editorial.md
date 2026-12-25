## Problem

**Find twice the area of the part of the rectangle that lies inside the tilted square.**

```text
Input             Output
2                 4
0 0 2 0 0 2 2     8
0 0 3 -1 -1 1 1
```

In the first case the square around (0, 0) with r = 2 covers the triangle below the line x + y = 2 inside the stall. Its area is 2, so the answer is 4.

## Understand The Problem

- The mat is a square turned by 45 degrees.
- Only its middle and r describe it.
- Touching along an edge or a point gives 0.

> **Note:** All corners of the shared shape are integer points, so twice its area is an integer and fits in 64 bits.

## Coming Up With The Solution

### Example 1: a stall on one side of the middle

Take r = 5 around (0, 0) and the stall from (1, 1) to (4, 3). The box to (4, 3) gives 24 - 4 = 20. The boxes to (1, 3) and (4, 1) give 6 and 8, and the box to (1, 1) gives 2. The answer is 20 - 6 - 8 + 2 = 8.

**Why this example?** It shows the four corner values and only one of them losing a triangle.

### Brute force

Look at every unit cell, cut it by its diagonals and count the pieces on the mat. With r near one billion there are far too many cells.

### Optimal

Move the middle of the mat to (0, 0). The box between the origin and a corner lies in one quadrant, where the mat is the triangle x + y ≤ r. So cut both sides at r, take the rectangle and remove the triangle with legs a + b - r, if that is positive. Give the value the sign of the product of the corner coordinates. The stall is then the value at (x2, y2), minus those at (x1, y2) and (x2, y1), plus the one at (x1, y1).

## Writing The Solution

Read the input, call `sharedArea`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:diamond-charger-over-painted-s-run]]

The time complexity is O(1) per case and the extra space is O(1).

Common mistake: Using floating point for areas near 10^18, or forgetting to cut a side at r.

**A rectangle is four signed boxes from the origin, and each box is easy.**
