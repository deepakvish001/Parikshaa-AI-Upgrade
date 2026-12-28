## Problem

**Average a photo of any size over a fixed grid of boxes, and send each box's number back to its pixels in equal shares.**

```text
Input       Output
1           2.000000 4.000000
1 3 4 2 2   5.000000 5.000000
1 3 5 7     1.000000 1.000000 2.000000 2.000000
2 2 0 4     4.000000 4.000000 1.000000 1.000000
6 10 8 8    3.000000 3.000000 -1.000000 -1.000000
4 8
12 -4
```

Three rows cut into two box rows give rows 0 to 1 and rows 1 to 2. The middle row belongs to both and collects two shares.

## Understand The Problem

- The start of a box is rounded down and its end is rounded up.
- `out` always has the grid's shape, for every photo size.
- Boxes may have different sizes, so divisors differ too.

> **Note:** A grid of 1 by 1 is called global average pooling: each channel becomes one number, and each pixel gets the same share.

## Coming Up With The Solution

### Example 1: five pixels in two boxes

The strip is 1, 2, 3, 4, 10. Box 0 covers places 0 to 2 and box 1 covers places 2 to 4. The averages are 2 and 17 / 3. With g = 3 and 6 the shares are 1 and 2, so the pixels get 1, 1, 3, 2, 2.

**Why this example?** The pixel in the middle is shared, although each box has the same size.

### Brute force

Loop over the boxes and their pixels, forward and backward. It is right, but it repeats the same row and column ranges for each box and channel.

### Optimal

A box is a row range combined with a column range, so its average is an average over rows and then over columns. Put the row weights in a table with `a` rows and `H` columns, each row adding up to 1, and the column weights in a second table. Forward multiplies the photo by both tables. Backward multiplies `g` by the same tables turned over, and shared pixels add up on their own.

## Writing The Solution

Read the input, call `pool_to_grid`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(C · a · H · (W + b)) and the extra space is O(a · H + b · W + C · H · W).

Common mistake: Rounding the end of a box down. The boxes then no longer overlap, and a grid larger than the photo gets empty boxes.

**A layer that is a matrix product goes back through the same matrix turned over.**
