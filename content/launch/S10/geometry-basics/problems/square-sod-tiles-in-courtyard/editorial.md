## Problem

**Count the unit grid squares that lie completely inside a convex polygon.**

```text
Input   Output
3       6
0 0
4 0
0 4
```

In the triangle with legs of length 4, the strips starting at x = 0, 1, 2, 3 have room for 3, 2, 1 and 0 squares, which is 6.

## Understand The Problem

- A square never crosses a grid line.
- All four of its corners must be inside or on the border.
- A convex garden with four such corners contains the whole square.

> **Note:** In one strip the squares that fit form one unbroken block, because the garden is convex.

## Coming Up With The Solution

### Example 1: a slanting side

Let the lower border go from `(0, 0)` to `(2, 1)` and the roof stay at y = 3. The floors at x = 0, 1, 2 are 0, 1, 1, because 0.5 is rounded up. The first strip uses floor 1 and holds 2 squares. The second also holds 2.

**Why this example?** The floor in a strip is decided by its higher edge, not by its left edge.

### Brute force

Try every square of the bounding box and test its corners against all sides. The box can have 4·10^10 squares.

### Optimal

Make the corner list anticlockwise. Then sides that go right form the lower border and sides that go left form the upper one. For every integer x under a side, compute its height with integer division, rounding up on the lower border and down on the upper one. A lower convex border is highest at an edge of the strip, and an upper one lowest at an edge. So add `max(0, min(roof) − max(floor))` for each strip. Each x is visited about twice.

## Writing The Solution

Read the input, call `countSquares`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:square-sod-tiles-in-courtyard-run]]

The time complexity is O(W + n), W is the width of the garden and the extra space is O(W).

Common mistake: using `/` in C++ for negative numbers. It rounds toward zero, not down.

**Convex shapes can be counted strip by strip with only the two edges.**
