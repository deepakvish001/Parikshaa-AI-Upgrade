## Problem

**From the gradient of the scores of a dense layer, find the gradient of its weights, its bias and its input.**

```text
Input    Output
1        -2.000000 5.000000
2 3 2    3.000000 3.000000
1 2 0    -2.000000 2.000000
3 -1 2   0.000000 3.000000
1 0      1.000000 4.000000 -2.000000
2 1      -1.000000 -1.000000 -1.000000
0 -1
1 2
-1 1
```

Weight (1, 1) carries 1 and 3 in the two rows, and the gradients of its score are 1 and -1. The shares are 1 and -3, together -2.

## Understand The Problem

- Each gradient has the shape of the thing it belongs to.
- The bias acts like a weight whose input is always 1, so it just adds up the column.
- `dX` is what the layer before will receive as its own incoming gradient.

> **Note:** $G$ carries everything that happened later. If the loss is a mean over the rows, each number in $G$ is already divided by $n$.

## Coming Up With The Solution

### Example 1: two rows, one input, two units

`X` is 2 and 3, `W` is (1, 4), and `G` has the rows (1, 0) and (-1, 2). `dW` is (2 - 3, 0 + 6) = (-1, 6). `db` is (0, 2). `dX` is 1 + 0 = 1 for row 1 and -1 + 8 = 7 for row 2.

**Why this example?** It has three different shapes, so every wrong turn shows at once.

### Brute force

Three nested loops over rows, inputs and units add up each wire's share. For 400 rows with 60 inputs and 70 units these are 1.7 million steps in slow Python.

### Optimal

Fix one weight and write its sum: $\sum_r X_{ri} G_{rj}$. That is row $i$ of $X^\top$ times column $j$ of $G$, so $dW = X^\top G$. The input sum $\sum_j G_{rj} W_{ij}$ is $G W^\top$. The bias sum runs down the rows of $G$.

## Writing The Solution

Read the input, call `hand_back`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · d_in · d_out) and the extra space is O(n · d_in + d_in · d_out).

Common mistake: Making a wrong product fit with `reshape`. The shape looks right, but the numbers sit in other cells.

**Whatever is used many times adds up what comes back from every use.**
