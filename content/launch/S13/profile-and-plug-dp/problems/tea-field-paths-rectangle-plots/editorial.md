## Problem

**Choose pieces of path so that all plots are rectangles and the total value is largest.**

```text
Input      Output
3 3        16
5 -2
4 -3
-6 1
-1 -2 -4
3 2 1
```

The full line under row 1 gives 6. The vertical line above it gives 9, and it ends on the first line. One more piece below gives 1. Together 16.

## Understand The Problem

- A piece lies between two beds that share a side.
- Every plot is a rectangle, and no piece has the same plot on both sides.
- Building nothing is a plan, so the answer is at least 0.

> **Note:** Only the corners inside the field matter. On the edge of the field a path may always end.

## Coming Up With The Solution

### Example 1: two rows, two columns

Let the side pieces be 3 and 3, and the lower pieces 4 and -9. The vertical line alone gives 6. Adding the piece of value 4 makes a T and gives 10. The piece of 4 with only one side piece makes a right angle, so it is not allowed.

**Why this example?** It shows all three kinds of corner: a line, a T and a forbidden angle.

### Brute force

Put rectangles one after another in every way. A field of 40 by 13 beds has far too many ways.

### Optimal

A plot that is not a rectangle has an inner corner where exactly two pieces meet at a right angle. A path that stops has a corner with exactly one piece. So the two rules are the same as one rule for each corner. Go over the corners row by row and keep one bit for each vertical path and one bit for the piece on the left. At each corner choose the right piece and the lower piece, and drop the forbidden shapes.

## Writing The Solution

Read the input, call `bestPaths`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tea-field-paths-rectangle-plot-run]]

The time complexity is O(n · m · 2^m) and the extra space is O(2^m).

Common mistake: splitting with full lines again and again. A windmill of five plots has no full line.

**Look for the small local rule that gives the big global shape.**
