## Problem

**Count the pieces of a round top after n straight cuts.**

```text
Input      Output
4 5        9
0 -1 0 1
-1 0 1 0
0 0 1 1
2 0 2 1
```

The lines x = 0, y = 0 and x = y all pass through the centre and give 6 pieces. The line x = 2 meets two of them inside, so it adds 3 more, for 9.

## Understand The Problem

- A cut is a whole line, not the segment between its two points.
- A line that only touches the rim adds nothing.
- The same line given twice counts once.

> **Note:** A point where three lines meet splits less than three separate crossings would.

## Coming Up With The Solution

### Example 1: three lines through one point

Take a big circle and the lines x = 0, y = 0 and x = y. The first line makes 2 pieces. The second meets it at one point, so it adds 2, giving 4. The third meets both at the same point. That is one point, so it adds 2, giving 6 and not 7.

**Why this example?** It shows that we must count points, not pairs of lines.

### Brute force

Keep every crossing point inside the circle with the set of lines through it, using exact fractions. A point on k lines adds k - 1. It is right, but building a million fraction points is slow.

### Optimal

Add the lines one at a time. Inside the circle, the earlier meeting points cut the new line into 1 + p parts, where p counts different points. Each part splits one old piece, so the answer grows by 1 + p. To compare points on one line, x alone is enough (y if the line is vertical). The crossing is a fraction with a small denominator, so two different points never become the same double, and equal points give the same double. The test for inside uses only integers: `px² + py² < R² · det²`.

## Writing The Solution

Read the input, call `countPieces`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:pieces-after-saw-cuts-round-to-run]]

The time complexity is O(n^2 log n) and the extra space is O(n).

Common mistake: counting every crossing pair, keeping repeated lines, or counting points that lie on the rim.

**Each new cut adds one piece for itself and one for each new place it crosses.**
