## Problem

**For every pixel of a scanned form, find how fast the grey changes and in which direction it gets brighter.**

```text
Input      Output
2          0.000000 320.000000 320.000000
2 3        0.000000 320.000000 320.000000
10 10 90   0.000000 0.000000 0.000000
10 10 90   0.000000 0.000000 0.000000
2 2        14.142136 31.622777
0 0        31.622777 42.426407
0 10       45.000000 71.565051
           18.434949 45.000000
```

In the first case the change is 80 in three rows with the weights 1, 2, 1, which makes 320; there is no change downwards, so the direction is 0.

## Understand The Problem

- `gx` compares columns and `gy` compares rows.
- Rows grow downwards, so 90 degrees means brighter downwards.
- A pixel at the border looks at copies of the border pixels, not at black.

> **Note:** The weights 1, 2, 1 do a little smoothing across the change. One spot of dust then moves the result less than a plain difference would.

## Coming Up With The Solution

### Example 1: a corner of ink

The window has the rows 200 200 200, 200 50 50 and 200 50 50. The right side is 200 + 2·50 + 50 = 350 and the left side is 800, so gx = -450. By symmetry gy = -450. The strength is 636.396 and the direction is 225: up and to the left.

**Why this example?** Both changes are negative, the quarter where a plain arctangent of gy / gx would say 45.

### Brute force

Loop over the pixels and over the nine places of each table. The cost grows with the pixels only, but each of them needs 18 slow steps.

### Optimal

Change the type to a signed one and add a frame of copied border pixels. The sum `1, 2, 1` down the rows, taken for all columns at once, gives a table; `gx` is its slice two columns on minus the slice itself. Do the same the other way for `gy`. Two array functions then give length and angle.

## Writing The Solution

Read the input, call `box_borders`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(H · W) and the extra space is O(H · W).

Common mistake: Subtracting while the array is still `uint8`: 10 minus 20 becomes 246, and half of the borders point the wrong way.

**Fix the type, frame the image, then subtract slices.**
