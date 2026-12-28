## Problem

**List the edges of every anchor over the grid in the given order, and say which ones lie inside the photo.**

```text
Input        Output
1            1.000000 1.000000 9.000000 9.000000 1
1 2 10 1 2   3.000000 -3.000000 7.000000 13.000000 0
8            11.000000 1.000000 19.000000 9.000000 1
1 4          13.000000 -3.000000 17.000000 13.000000 0
```

With scale 8 and ratio 4 the width is 8 / 2 = 4 and the height 8 * 2 = 16. Around the middle (5, 5) that runs from -3 to 13 in y, outside a photo 10 high.

## Understand The Problem

- The ratio changes the shape and never the area.
- Column goes with x and row goes with y; a square grid hides a mix-up.
- The number of anchors is `rows * cols * S * R`.

> **Note:** The order looks like a detail, but the network's answers come in the same order. If the two differ, each prediction is added to someone else's anchor.

## Coming Up With The Solution

### Example 1: one cell for buses

Stride 20, cell in row 1, column 0: the middle is (10, 30). Scale 12 and ratio 0.25: the root is 0.5, so the width is 24 and the height 6. The edges are -2, 27, 22, 33. It sticks out on the left.

**Why this example?** A ratio below 1 gives a wide box, and the area 24 * 6 = 144 is still 12 squared.

### Brute force

Four loops, one inside the other, make each anchor alone. That is right, and slow for a real network with a hundred thousand anchors a photo.

### Optimal

From `h = q * w` and `w * h = s * s` we get `w = s / sqrt(q)`. The shapes are the same in every cell, so make them once around 0, 0. Make the middles row by row. Adding a `(cells, 1, 4)` array to a `(1, shapes, 4)` array gives all anchors, cell by cell, in the right order after a reshape.

## Writing The Solution

Read the input, call `make_anchors`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(rows * cols * S * R) and the extra space is O(rows * cols * S * R).

Common mistake: Leaving out the half in the middle. All anchors then sit half a cell too far up and left.

**Shapes once, middles once, then add.**
