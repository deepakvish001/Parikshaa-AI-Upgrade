## Problem

**Repair a program that mixes the paints of every pixel with one matrix product but puts numbers of different pixels together.**

```text
Input       Output
1           1 2 1 3
1 2 1 3 2   6.0000 12.0000 18.0000
1 2 3       2.0000 3.0000 4.0000
10 20 30
1 0.5
2 -0.1
0 1
```

The paints of the first pixel are 1 and 10. The broken program takes the first two stored numbers, 1 and 2, which are one paint at two pixels.

## Understand The Problem

- Right shapes prove nothing; `reshape` accepts any shape with the same count of numbers.
- With one old paint the way in is harmless, with one new paint the way back is.
- Each pixel's result depends on that pixel only.

> **Note:** This layer is used to change the number of channels cheaply. It has only $O \cdot C$ weights and $O$ biases.

## Coming Up With The Solution

### Example 1: two paints, two pixels

Paint 1 is 1 2 and paint 2 is 5 6, stored as 1 2 5 6. Cut into rows of two, that is (1, 2) and (5, 6). The pixels are really (1, 5) and (2, 6). With weights 1 and 1 the right sums are 6 and 8; the torn table gives 3 and 11.

**Why this example?** Four numbers are enough to see that the cut must follow the pixels, not the paints.

### Brute force

Loop over designs, new paints, pixels and old paints. It is right and useful for checking a repair, but slow on large piles.

### Optimal

Move the paint axis to the end, which gives design, row, column, paint. Now neighbours in the stored order are the paints of one pixel, so `reshape(-1, C)` makes one row for each pixel. Multiply by the weights turned to (C, O) and add the bias. Undo it backwards: shape to (N, H, W, O), then move the paint axis back to second place.

## Writing The Solution

Read the input, call `mix_channels`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(N O C H W), as one matrix product, and the extra space is O(N (C + O) H W).

Common mistake: Repairing only one of the two ends. A test with one new paint then passes, and the torn result shows up later.

**Move the axes first, cut second; on the way back, cut first and move second.**
