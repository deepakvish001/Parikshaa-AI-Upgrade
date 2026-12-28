## Problem

**Run an optimiser that stores only row and column sums and report its rates, update sizes and last weights.**

```text
Input                 Output
1                     0.67700320 1.21655251
2 2 3                 0.73260859 0.84514240
2 0.5 1 1e-30 0.001   0.00399676 1.57077045 1.39039224 -0.43105778 -1.22630140 0.19434236
1 2 2 0 -1 1
3 0 4 1 2 0
1 1 0 0 -2 2
```

The first step has decay 0, so the memory is just the first squares. The rebuilt table gives raw updates with RMS 1.2166, which are scaled down to RMS 1 and multiplied by the rate 0.67700320.

## Understand The Problem

- The step number starts at 1, so the zeros of the start vanish at once and no bias correction is needed.
- In a stack each matrix has its own two vectors, but the clipping and the rate belong to the whole parameter.
- Clipping only makes an update smaller.

> **Note:** For a table of m rows and n columns this keeps m + n numbers and not m times n. If the squared gradients are a column times a row, the rebuilt table is exact.

## Coming Up With The Solution

### Example 1: a table of two rows and two columns

Squares 1, 3 in the first row and 2, 6 in the second. The row sums are 4 and 8, the column sums 3 and 9, the total 12. The top left entry is 4 · 3 / 12 = 1 and the bottom right is 8 · 9 / 12 = 6. Both are exact.

**Why this example?** Here the second row is twice the first, the one case in which two edges hold the whole table.

### Brute force

Loop over matrices, rows and columns and follow each formula. It is right and easy to check, but slow in Python for real layers.

### Optimal

Sum the squares over the last axis for the rows and over the axis before it for the columns, and update both averages. Give the row vector a last axis and the column vector one before it, multiply, and divide by the row total of the same matrix. Divide the gradient by the root, take one RMS over everything, and clip. Compute the rate from the weights before the step, then move.

## Writing The Solution

Read the input, call `train`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(T · h · m · n) and the extra space is O(h · (m + n)) between the steps.

Common mistake: Reading the RMS of one matrix of the stack where the text says the whole parameter, or dividing by the threshold also when the update is already small.

**Two edges remember, one RMS protects, and the weights set their own step.**
