## Problem

**Compute the mean contrastive loss of a shuffled batch of views and its gradient for the raw rows.**

```text
Input     Output
1         0.802079
4 2 1     0.000000 -0.024628
2 3 0 1   0.474626 0.000000
2 0       -0.075940 0.056955
0 1       -0.005911 -0.007881
3 4
-4 3
```

View 0 gives its partner the share `0.56` with cosines 0, 0.6 and -0.8, and minus the log of it is 0.58; the mean over the four views is the printed loss.

## Understand The Problem

- The partner is in the sum, the view itself is not.
- `mate` can pair any two rows.
- The gradient has the shape of `x`, in the same row order.

> **Note:** The strongest pushes come from strangers that are close, since they hold large shares. A small temperature makes this sharper.

## Coming Up With The Solution

### Example 1: the row (3, 4)

Say the gradient for the unit row (0.6, 0.8) is (1, 0). Its part along the row is 0.6, so take away 0.6 times (0.6, 0.8), which is (0.36, 0.48). This leaves (0.64, -0.48). The raw row is 5 long, so the answer is (0.128, -0.096).

**Why this example?** Check it: (0.128, -0.096) and (3, 4) have the dot product 0. Making a row longer never changes the loss.

### Brute force

Follow every number of the table through all scores. Each of the n times D numbers touches all n views, about 5 million steps with 32 multiplications each at the largest size.

### Optimal

The loss changes with the score of `i` and `j` by the share `P[i][j]`, minus 1 for partners. Every score is a product of two unit rows, so row `a` collects from its row of `P` and from its column of `P`, and twice from its partner. Then go through the unit-length step: remove the part along the row, divide by the length.

## Writing The Solution

Read the input, call `pull_and_push`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n^2 D) and the extra space is O(n^2).

Common mistake: Using only the row of `P`. The loss of all other views holds this view too, and `P` is not symmetric.

**Write the shares once; the row side and the column side of that table are the whole gradient.**
