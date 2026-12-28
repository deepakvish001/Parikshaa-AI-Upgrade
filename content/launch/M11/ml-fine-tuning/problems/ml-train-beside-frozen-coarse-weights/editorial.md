## Problem

**Round a matrix block by block to a table, then make one training step on the two thin factors beside it.**

```text
Input                                                                                                                    Output
1                                                                                                                        0.08000000 0.62500000 0.29300000
2 2 1 1 2 1 0.200                                                                                                        0.80000000 1.00000000
-1.0000 -0.7000 -0.5200 -0.3900 -0.2800 -0.1800 -0.0900 0.0000 0.0800 0.1600 0.2500 0.3400 0.4400 0.5600 0.7300 1.0000   0.10000000
1.00 0.45                                                                                                                0.80000000
-2.00 0.60
1.00 1.00
0.00
1.00
1.00 0.00
1.50 -2.00
```

The worst miss is 0.68 against 0.60. The residuals are -0.5 and 1, so the loss is 1.25 / 2 = 0.625, and after the step 0.293.

## Understand The Problem

- Four bits name one of 16 levels; each block also keeps its scale.
- Small blocks follow the weights better but need more scales.
- The factors also learn to repair a part of the rounding error.

> **Note:** Nothing is differentiated through the rounding. The rounded matrix is just a constant in the loss.

## Coming Up With The Solution

### Example 1: one weight, one example

Let the stored weight be 1, A = 2, B = 1, alpha = 1, r = 1, x = 1 and y = 1. The output is 1 + 2 = 3, the residual 2, the loss 4. G is 2 · 2 · 1 = 4, so B gets 4 · 2 = 8 and A gets 1 · 4 = 4. With lr 0.1: A = 1.6, B = 0.2, the output is 1.32 and the loss 0.1024.

**Why this example?** Both gradients use the old values: 8 comes from A = 2 and not from 1.6.

### Brute force

Scan the 16 levels for each weight and add the slopes over examples, outputs, ranks and inputs in four nested loops.

### Optimal

Pad the list, give each block a row, divide by the row's scale and take the first level whose distance is within the tie limit of the smallest. For the step, let R be the residuals and `G = s * 2 / (k m) * R.T @ X`. Then the gradient of A is `B.T @ G` and that of B is `G @ A.T`.

## Writing The Solution

Read the input, call `coarse_step`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k m n) and the extra space is O(k m + m n).

Common mistake: Updating A first and using the new A for B. That is another method, and its numbers differ.

**Rounding saves memory, the thin factors do the learning.**
