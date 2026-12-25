## Problem

**Remove k corners of a convex plot, smallest corner triangle first, then count the grid points strictly inside.**

```text
Input   Output
6 2     2 14
0 0
4 0
7 2
4 4
0 4
-1 2
```

Stone 6 has the smallest triangle and leaves first. After that stone 2 wins with twice area 8. Stones 1, 3, 4 and 5 remain, and Pick's theorem gives 14.

## Understand The Problem

- A triangle is made from the current neighbours, not the first ones.
- Ties go to the smallest stone number.
- With `k = 0` print 0 for the stone.

> **Note:** A convex plot stays convex when a corner is removed, so the triangle is always real.

## Coming Up With The Solution

### Example 1: a square with one extra bump

Take stones `(0,0)`, `(2,-1)`, `(4,0)`, `(4,4)`, `(0,4)` and k = 1. Stone 2 makes a triangle of twice area 4, while the others are much larger. After it leaves, the plot is a square of side 4 with 9 inside points.

**Why this example?** The bump is small, so it is the first to go, and the answer is easy to check.

### Brute force

In every step compute all triangles and remove the smallest. That is `n·k`, about 450 million steps.

### Optimal

Keep for each stone its previous and next stone. Put `(twice the area, number)` of every stone in a priority queue. Pop the smallest. If the stone is gone or its area has changed since, skip it. Otherwise remove it, join the neighbours and push their new areas. After k removals run shoelace and a gcd per side over the stones that are left, and apply Pick: `I = (2A − B)/2 + 1`.

## Writing The Solution

Read the input, call `trimPlot`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:trim-plot-smallest-corner-firs-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: trusting an old queue entry. A neighbour's triangle grows after a removal.

**Lazy deletion lets a plain heap handle changing values.**
