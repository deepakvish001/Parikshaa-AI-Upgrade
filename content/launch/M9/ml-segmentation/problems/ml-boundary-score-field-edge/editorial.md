## Problem

**For many tolerances, find which share of each edge lies near the other edge, and join both shares into one score.**

```text
Input   Output
2       1.000000 1.000000 1.000000
4 5 2   0.500000 0.500000 0.500000
1 0     0.000000 0.000000 0.000000
00000
01110
01110
01110
00000
00111
00111
00111
2 3 1
2
110
110
000
000
```

Moving the field by one column keeps 4 of the 8 edge pixels in place, so tolerance 0 gives one half; tolerance 1 forgives the whole move.

## Understand The Problem

- An edge pixel is a 1 with a 0, or the outside, on one of its four sides.
- Precision asks about the guessed edge, recall about the true one; they need two different searches.
- A distance equal to the tolerance is near.

> **Note:** A stray speck costs precision only. A missing part of the field costs recall only. One number alone hides which of them happened.

## Coming Up With The Solution

### Example 1: a post beside a wall

The other edge has pixels in column 0, row 0 and in column 3, row 4. Our pixel is at row 4, column 1. Column 0: 4 rows and 1 column away, 16 + 1 = 17. Column 3: 0 rows and 2 columns away, 0 + 4 = 4. The smallest is 4, so the distance is 2.

**Why this example?** The pixel in the nearer column is the farther one, so stopping at the first column with an edge would be wrong.

### Brute force

Compare all pairs. A noisy mask of 250,000 pixels has over 100,000 edge pixels, which makes more than 10 billion pairs, once for precision and once for recall.

### Optimal

For every pixel, a sweep down and a sweep up give the row distance to the nearest edge pixel of its column. The nearest one overall lies in some column, so try each column: squared column step plus squared row distance. The smallest sum is the exact squared distance. Sort these and count with a binary search how many are at most the squared tolerance.

## Writing The Solution

Read the input, call `edge_scores`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(H * W + (|T| + |G|) * W + Q log(H * W)), all of it in fast array steps, and the extra space is O(H * W + W * W).

Common mistake: Growing the edge by a square window. It lets pixels at the corners match, although they are 1.4 times as far away.

**Work out the distance once, then every tolerance is only a count.**
