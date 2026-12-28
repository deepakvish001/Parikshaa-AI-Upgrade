## Problem

**Find all second derivatives of a weighted sum of exponentials at one point.**

```text
Input   Output
2       11.000000 1.000000
2 2     1.000000 9.000000
2 1     -10.873127
0 0
1 2
3 -1
1 1
-1
0.5
2
```

At x = 0 every exponential is 1, so each term adds its weight times the products of its own row, and the two small tables add up to (11, 1; 1, 9).

## Understand The Problem

- Row k of `A` belongs to term k, column i to input i.
- The answer has one row and one column per input, however many terms there are.
- A negative weight makes its term bend downwards.

> **Note:** The table is symmetric: the order of the two derivatives does not matter.

## Coming Up With The Solution

### Example 1: two terms, one of them negative

Take rows (1, 1) and (2, 0), weights 1 and -1, at x = 0. The sizes are 1 and -1. The first term gives (1, 1; 1, 1), the second -(4, 0; 0, 0). The sum is (-3, 1; 1, 1).

**Why this example?** It shows that a term can take away, so a square root of the size is not safe.

### Brute force

Fill each of the d · d entries by a loop over the n terms. With 500 terms and 200 inputs that is 20 million steps in Python.

### Optimal

Each derivative of an exponential brings one number of the row down in front, so term k adds size times a_i times a_j, where size is weight times exponential. Work out all sizes at once with one matrix by vector product. Scale each row of `A` by its size, then multiply by the transpose of `A`. The product does the sum over the terms for every pair of inputs.

## Writing The Solution

Read the input, call `bend_table`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n·d²) and the extra space is O(n·d + d²).

Common mistake: Multiplying the full slope by i with the full slope by j. Each term must be multiplied by itself first and summed after that.

**Rows scaled by their size, then one product with the transpose: that is every Hessian of this kind.**
