## Problem

**Read the same boxes from a feature map in two ways, by the largest value of rounded bins and by the mean of points in exact bins.**

```text
Input             Output
1                 7.00000000 7.00000000
1 2 3 1 4 1 2 1   3.75000000 4.00000000
1 2 4
5 7 3
2 2 10 6
```

The rounded box has three columns for two bins, so both take the middle column. The exact box gives points in the middle between four cells, whose means are 3.75 and 4.

## Understand The Problem

- `x` belongs to columns and is the last axis of the map.
- The value of a cell sits at its middle, half a cell after its edge.
- A box edge exactly on a cell line is not rounded further.

> **Note:** With stride 16 a rounding error of half a cell is 8 pixels in the photo, a whole wheel of a far car.

## Coming Up With The Solution

### Example 1: one row of four cells

Cells 0, 10, 20, 30 and a box from 1.25 to 2.25, one bin, one point. The point is at 1.75, which is place 1.25 counted in middles: 10 plus a quarter of 10, so 12.5. Pooling rounds to cells 1 and 2 and says 20.

**Why this example?** It shows the half cell and the rounding in one line.

### Brute force

Fill each bin on its own with four loops. With 60 boxes, 8 channels, 49 bins and 64 points that is 1.5 million interpolations in Python.

### Optimal

The row places do not depend on the column, so work out two short lists. For each place keep the cell middle below, the one above and the fraction. Blend whole rows first, then columns of the result; every channel goes along. Reshape so that the points of a bin have axes of their own, and take the mean. For pooling, the bin limits are whole-number divisions, and each bin is one slice.

## Writing The Solution

Read the input, call `region_two_ways`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(R C (out_h out_w s^2 + H W)) and the extra space is O(R C out_h out_w).

Common mistake: Reading the map at the point without subtracting half a cell. A flat map hides it; any slope shows it.

**Round nothing until you must, and remember where the middle of a cell is.**
