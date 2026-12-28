## Problem

**Send all rows through one layer: weighted sums, a bias for each neuron, then ReLU.**

```text
Input      Output
2          2 2
2 3 2      0.000000 3.500000
1 2 0      4.000000 1.500000
0 -1 3     3
1 -1       0.500000 0.000000 0.000000
0 2
2 1
-2 0.5
0 2 3
2 -3
1 0 -1
1 -1 0.5
1.5 -4 0
```

Box 1 and neuron 2 give 1 · (-1) + 2 · 2 + 0 · 1 + 0.5 = 3.5. Neuron 1 ends at -1, which ReLU turns into 0.

## Understand The Problem

- A row of `X` meets a column of `W`; the result sits at that row and that column.
- `b` has one number per neuron, so the same `b` is added to each row.
- A box alone has one axis and its answer has one axis too.

> **Note:** Real networks run on batches because one large matrix product is much faster than many small ones.

## Coming Up With The Solution

### Example 1: one box, two neurons

`x = (1, 4)`, the weights of neuron 1 are (3, -1) and its bias is 2: 3 - 4 + 2 = 1, so the output is 1. Neuron 2 has (0, -1) and bias 1: -4 + 1 = -3, so the output is 0.

**Why this example?** Neuron 1 has a negative sum before its bias, so the order of the two last steps matters.

### Brute force

Three loops: boxes, neurons, measurements. The result is right, but plain Python does each small product on its own and is slow on a big batch.

### Optimal

`X @ W` holds every sum of row times column. Adding `b` stretches it over the rows, because its length is the number of columns. `np.maximum(0.0, Z)` compares each number with 0. When `X` has one axis, `@` returns one axis, so the same line works for a box alone.

## Writing The Solution

Read the input, call `dense_relu`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · d_in · d_out) and the extra space is O(n · d_out).

Common mistake: Taking ReLU before adding the bias. The bias is part of the sum, and it decides how early a neuron wakes up.

**Multiply, add the bias, then bend: always in this order.**
