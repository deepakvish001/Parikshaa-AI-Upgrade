## Problem

**Fill one box in every photo and give each photo the label its pixels deserve.**

```text
Input               Output
1                   10 2 3 40 50 60
2 2 3 2             0.66666667 0.33333333
swap 0              1 2 3 40 5 6
10 20 30 40 50 60   0.16666667 0.83333333
1 2 3 4 5 6
0 1
1 0
0 2 2 2
1 0 1 1
```

The first box asks for 4 pixels, but only 2 are inside the photo. So 2 of 6 pixels are the partner's and the label is 0.666667 and 0.333333.

## Understand The Problem

- The four numbers of a box are its centre and its full size, not its corners.
- `partner` holds a place in the same batch, and its photo is used as it came in.
- In `cover` mode the partner plays no part.

> **Note:** Both tricks push the model to use the whole photo. Swapping also teaches it to say "mostly this, partly that".

## Coming Up With The Solution

### Example 1: a box in the corner

A photo has 4 rows and 5 columns, 20 pixels. A box of 3 by 3 has its centre at row 0, column 4. It asks for rows -1 to 1 and columns 3 to 5. Rows 0 and 1 and columns 3 and 4 remain: 4 pixels. The share is 4/20 = 0.2, not 9/20.

**Why this example?** More than half of the box is lost, so the two ways of counting are far apart.

### Brute force

Ask each pixel whether it is in the box. The work is the same, but a Python loop over every pixel is slow in a real training loop.

### Optimal

Make a true or false table for the rows, `(n, height)`, and one for the columns, `(n, width)`. Joined by broadcasting they give one mask for the whole batch. Pixels outside the photo never appear in it, so clipping needs no extra step. Pick pixels with the mask, and take its average per photo as the share.

## Writing The Solution

Read the input, call `patch_photos`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · height · width) and the extra space is O(n · height · width).

Common mistake: Using `h · w` of the asked box for the label. At the border the model is then told that it sees more of the partner than it does.

**Count the pixels you pasted, not the pixels you asked for.**
