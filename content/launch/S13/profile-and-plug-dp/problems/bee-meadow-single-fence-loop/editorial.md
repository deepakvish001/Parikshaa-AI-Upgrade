## Problem

**Build one closed loop on the grid lines so that the values inside minus the wire are largest.**

```text
Input   Output
1 2 1   3
5 4
```

The loop around both cells has 6 sides and gives 9 - 6 = 3. Each cell alone gives less.

## Understand The Problem

- The wire has 0 or 2 sides at every point.
- There is exactly one loop, so two separate parts are not allowed, and a hole is not allowed either.
- The answer can be negative, because one loop must be built.

> **Note:** We look at points, not at cells. A row of 8 cells has 9 points.

## Coming Up With The Solution

### Example 1: a cup of three columns

Let the wire go down on both outer sides and also around the empty middle column. In the upper rows the border has four open ends: left, right, left, right. Below the empty column the second and the third end meet: a right end and a left end. They are from different pieces, so this is allowed, and left, right stays. At the bottom these two meet and the loop is finished.

**Why this example?** It shows a join of two pieces and the end of the loop.

### Brute force

Try each set of cells. With 160 cells this is impossible.

### Optimal

Go over the points. A state holds left and right brackets for the open ends. At a point with no end, start a new pair or leave it. With one end, go on down or to the right. With two ends, join them; if both are left ends or both are right ends, turn the bracket of the partner. The ends of one piece may meet only when nothing else is open. A cell is inside when an odd number of vertical sides stands to its left.

## Writing The Solution

Read the input, call `bestLoop`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:bee-meadow-single-fence-loop-run]]

The time complexity is O(n · m · B · m), B ≤ 2188 is the number of bracket states for m = 8 and the extra space is O(B).

Common mistake: closing a piece while others are open. This makes several loops.

**The border already knows what is inside: count its sides modulo 2.**
