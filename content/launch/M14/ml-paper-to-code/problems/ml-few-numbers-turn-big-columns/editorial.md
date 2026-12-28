## Problem

**Split a weight matrix into column directions with a low-rank update and column lengths, then find the loss, the gradients in two modes, and the loss after one step.**

```text
Input                 Output
1                     0.50000000 0.35051699
2 1 1 1 2 0.01 full   0.60000000
1                     2.56000000
4                     2.56000000
1                     -1.92000000
1
0
10
1
5 8
```

V is (3, 4) and m is 10, so W is (6, 8), one too much in the first output: loss 0.5. The full gradients are 0.6 for m, 2.56 for A and (2.56, -1.92) for B; one step brings the loss to 0.35051699.

## Understand The Problem

- There is one length for each input feature, measured down the rows of a column.
- The loss is averaged over the inputs, not over the outputs.
- `frozen` changes only the gradients of $A$ and $B$, never those of $m$.

> **Note:** Low-rank tuning alone must change length and direction with the same few numbers. Splitting them gives length its own free number and leaves the low-rank part to turn the columns.

## Coming Up With The Solution

### Example 1: one column in frozen mode

V = (3, 4) has length 5, m = 10, so W = (6, 8). With target (5, 8) and input 1 the gradient for W is (1, 0). Its part along (0.6, 0.8) has size 0.6, the gradient of m. Frozen, V gets (1, 0) times 10 / 5 = (2, 0). Full, the part (0.36, 0.48) is removed first: (0.64, -0.48) times 2 = (1.28, -0.96).

**Why this example?** The full gradient is at a right angle to V: 3 times 1.28 minus 4 times 0.96 is 0. That is a check for any size.

### Brute force

Move each trained number and measure the loss again. It is right but needs four full passes for every number; keep it as a test of your formulas.

### Optimal

Compute the error, then the gradient for W as errors times inputs over N. Multiply by the unit columns of V and add down each column: that is the gradient of m. In full mode subtract this part. Scale columns by m over length. With the scale alpha / r, B gets that matrix times A transposed, and A gets B transposed times it.

## Writing The Solution

Read the input, call `dora_step`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(N * d * k + r * d * k) and the extra space is O(d * k).

Common mistake: Measuring lengths along rows. With a square matrix nothing crashes and the numbers look fine. Test with d and k different.

**What the forward pass divides out, the true gradient must not contain.**
