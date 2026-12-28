## Problem

**Find the least loss that any fix of a given rank can reach on the data.**

```text
Input     Output
1         3.000000000 1.500000000 0.833333333
3 2 2 3
3 0
0 1
0 0
6 3
2 5
1 2
1 1
2 3
0 1 2
```

The full fix has the rows (1, 0) and (0, 2). Its larger number is the 2, but clearing the 3 in the outputs gains 9 and clearing the 2 only 4, so rank 1 goes to the first row.

## Understand The Problem

- Only the fix has a limited rank; `W0` plus the fix may have any rank.
- The loss is a mean over all `n · q` numbers.
- The part of the residual outside the span of `X` stays in every answer, even without a rank limit.

> **Note:** This number is a floor for LoRA on one linear layer: training can come close to it but never below it.

## Coming Up With The Solution

### Example 1: a big input and a small one

Two inputs, (10, 0) and (0, 1), want the changes (10, 0) and (0, 5). The full fix has 1 and 5 on its diagonal. Cutting it to rank 1 keeps the 5 and leaves 100. Keeping the 1 leaves only 25.

**Why this example?** It shows that size in the weights is not size in the outputs.

### Brute force

Training a rank r fix by gradient steps for every rank asked is slow and may stop early. Exact fractions and Jacobi rotations give the right value but take far too long for 80 columns.

### Optimal

Let R be Y − X·W0 and P the projection onto the span of the columns of X. XΔ lies in that span, so the loss is ‖R − PR‖² plus ‖PR − XΔ‖². The best matrix of rank r near PR is its singular value cut. The columns of that cut stay in the span, so it equals XΔ for a Δ of rank at most r: the bound is reached. The rest is the sum of the squared singular values after the first r. Take the basis from the SVD of X and drop directions whose singular value is zero up to rounding. In this basis PR is a small matrix, and one list of tail sums answers every rank.

## Writing The Solution

Read the input, call `least_losses`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n·p·min(n, p) + n·p·q + p·q·min(p, q)) and the extra space is O(n·(p + q)).

Common mistake: Cutting the singular values of the unlimited best fix. That is best for the distance between weights, not between outputs.

**Measure a small fix where the loss is measured: in the outputs.**
