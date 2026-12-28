## Problem

**Say for each point of the lot whether it is behind the camera, outside the picture or seen, and at which pixel.**

```text
Input         Output
1             2 130.000000 40.000000
4 160 120 1   2 130.000000 40.000000
100 0 80      1 180.000000 60.000000
0 100 60      0 0.000000 0.000000
0 0 1
1 0 0
0 -1 0
0 0 -1
0 0 10
5 2 0 1
-10 -4 0 -2
10 0 0 1
0 0 12 1
```

The first two rows are one place, (5, 2, 0), at pixel (130, 40); the third misses the picture and the fourth is above the camera.

## Understand The Problem

- `R` turns the axes of the lot into right, down and forward.
- A direction has no depth to compare with `near`; it only needs to point forwards.
- An outside point still reports its pixel, a point not in front reports zeros.

> **Note:** A place behind the camera also has a pixel by the formula, mirrored through the centre. That is why the depth is checked first.

## Coming Up With The Solution

### Example 1: a camera at height 2 looking along a road

The camera coordinates are (X, Y, Z) with Y down. A stone 4 ahead on the road is (0, 2, 4): v = 100 · 2 / 4 = 50 below the middle. At 8 ahead it is 25 below, at 20 ahead 10 below. The road's direction is (0, 0, 1): 0 below, the horizon.

**Why this example?** The stone moves towards the pixel of the direction, so w = 0 is the limit of far places.

### Brute force

A loop with one branch for places and one for directions is correct, but slow in plain Python for many points.

### Optimal

Take (x, y, z) - w·C for all rows, then multiply by `R`. For places this is w times the true vector. The pixel is a quotient, so w cancels there. The depth is the third number divided by w. Build the masks from the depth, divide only where a point is in front, then compare with the edges.

## Writing The Solution

Read the input, call `lot_to_pixels`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Checking the sign of the third number without dividing by a negative w.

**The factor w cancels in a pixel, never in a depth.**
