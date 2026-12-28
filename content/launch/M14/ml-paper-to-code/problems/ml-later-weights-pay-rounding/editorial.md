## Problem

**Round a weight matrix column by column so that the layer's outputs on the seen inputs change as little as possible.**

```text
Input               Output
1                   0.03250000 0.67500000 0.27500000
1 3 4 2 3           1 2 3
1.400 1.300 3.000
1 1 0
2 1 0
1 2 0
0 0 1
```

The first weight loses 0.4 when it is rounded. The first two inputs mostly come together, so the second weight takes over 0.326 of it and lands on mark 2. Its own error grows, the output error falls from 0.675 to 0.275.

## Understand The Problem

- The marks come from the given weights, dead columns included.
- The mean for λ is taken after dead columns got their 1.
- A code can hit 0 or the last mark, because moved weights may leave the row's range.

> **Note:** The change of the outputs is a quadratic form in the weight changes with matrix H, the same for all rows. That is why one inverse serves the whole layer.

## Coming Up With The Solution

### Example 1: two weights with alike inputs

Let H be 1 on the diagonal and 0.9 beside it, with no λ, marks at whole numbers and weights 1.4 and 0.2. The first goes to 1: the gap is 0.4. The inverse has the ratio -0.9 in its first row, so the second weight moves to 0.2 + 0.36 = 0.56 and is rounded to 1. The error is 0.16 + 0.64 - 2 · 0.9 · 0.32 = 0.224. Plain rounding gives 1 and 0 with the error 0.16 + 0.04 + 2 · 0.9 · 0.08 = 0.344.

**Why this example?** The second weight ends farther from its own value, and the output is still better.

### Brute force

Invert each shrinking block afresh. That is d inverses of cost d³: about 1.4 billion steps for 192 columns, and far more in plain loops.

### Optimal

Fix one weight and ask where the free ones should go: setting the slope of the quadratic to zero gives exactly the ratio `P_jk / P_jj`. When the first free column is fixed, the inverse of the rest is `P` minus the outer product of its first column with itself over `P_jj`. These steps are the steps of a Cholesky factorisation of the full inverse, so row j of the upper factor, divided by its diagonal entry, holds the ratios of step j. Then a column costs one outer product for all rows.

## Writing The Solution

Read the input, call `compress`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n d^2 + d^3 + r d^2) and the extra space is O(d^2 + r d).

Common mistake: Reading the ratios of every step from the full inverse. The columns already rounded cannot move, yet that inverse counts on them moving.

**Round one, let the free ones repair, and never let a fixed one move again.**
