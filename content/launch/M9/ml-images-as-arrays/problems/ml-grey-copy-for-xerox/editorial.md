## Problem

**Turn a colour photo into a grey one with given weights, and leave a grey photo as it is.**

```text
Input                  Output
2                      119.0000 166.7500
1 2 3                  12.0000 200.0000
0.2500 0.6500 0.1000   0.0000 77.0000
200 100 40 0 255 10
2 2 1
0.2500 0.6500 0.1000
12 200
0 77
```

The pixel (200, 100, 40) with weights 0.25, 0.65 and 0.1 gives 50 + 65 + 4 = 119. The grey photo of case 2 comes back unchanged.

## Understand The Problem

- The order is red, green, blue, both in the pixels and in the weights.
- The result has two axes: the channel axis is gone.
- Nothing is rounded, so the result must be a float array.

> **Note:** The weights add up to 1. So a pixel with three equal numbers keeps its value, and white stays white.

## Coming Up With The Solution

### Example 1: one leaf pixel

Take the pixel (50, 150, 100) and weights 0.2, 0.7, 0.1. Red gives 10, green gives 105, blue gives 10. The grey value is 125. The plain mean would be 100, too dark for a green leaf.

**Why this example?** It shows how far the plain mean can be from the weighted one.

### Brute force

Two loops over the pixels with three products in each. It is correct, but NumPy can do the same for all pixels in one step.

### Optimal

The sum runs along the last axis, and its length is 3, just like the weights. A matrix product of the photo with the weights does this for every pixel at once: shape `(H, W, 3)` times shape `(3,)` gives `(H, W)`. Adding the three weighted sheets by hand is just as good. Check the number of axes first, because a grey photo has no channel axis to add over.

## Writing The Solution

Read the input, call `grey_copy`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(HW) and the extra space is O(HW).

Common mistake: Checking the last length instead of the number of axes. A grey photo with 3 columns also ends in a 3, and its rows would be mixed as if they were colours.

**Grey is a weighted sum along the channel axis, and that axis disappears.**
