## Problem

**Lay a stencil with spread holes on a grid with a border, move it by the stride, and write the weighted sum at every position.**

```text
Input                   Output
1                       3 2
2 5 2 2 1 2 1 0 1 2 1   0 -2
1 2 3 4 5               -1 13
6 7 8 9 0               21 7
1 2
0 -1
```

With a border row of 1s, the first position reads 1 and 1 there, and in the row below it the 1 has weight 0 and the 3 has weight -1, so 1 + 2 + 0 - 3 = 0. Rows move by 1 and columns by 2, which gives 3 rows and 2 columns.

## Understand The Problem

- The border holds `fill`; zero is only one possible floor.
- Rows and columns have their own stride, pad and dilation.
- Dots left over at the right or bottom edge are never read.

> **Note:** Dilation makes a stencil look further with the same number of weights. Stride makes the output smaller.

## Coming Up With The Solution

### Example 1: one row of dots

Row 4 1 3 2 5, fill 2, pad 1, weights 1 and 3, dilation 2, stride 2. Padded: 2 4 1 3 2 5 2. The starts are 0, 2 and 4. Sums: 2 + 3 · 1 = 5, 1 + 3 · 2 = 7, 2 + 3 · 2 = 8.

**Why this example?** Border, stride and dilation all act on one short row, and the last start reads the floor on the right.

### Brute force

For every position go through every hole. A 300 by 300 output with 40 by 40 weights needs over 140 million steps, many seconds in plain Python.

### Optimal

Change the order of the loops. One weight touches, over all positions, the dots that begin at `(i * dh, j * dw)` and go on in steps of the stride. That is one slice of the padded grid. Cut it to the size of the output, multiply it by the weight and add it. Only as many Python steps remain as there are weights.

## Writing The Solution

Read the input, call `stencil_pass`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(A B kh kw) for an output of A by B numbers, done as whole-array sums, and the extra space is O(H W + A B).

Common mistake: Reading the strides in the wrong order. With equal strides the answer is right, so test with different ones and a grid that is not square.

**Loop over the few weights and let whole slices do the many positions.**
