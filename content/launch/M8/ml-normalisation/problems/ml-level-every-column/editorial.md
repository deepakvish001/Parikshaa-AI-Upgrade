## Problem

**Bring each column of a batch to mean 0 and spread 1, then to the spread `gamma` and the centre `beta`, and return the means and variances too.**

```text
Input          Output
1              5.0000000 200.0000000 4.0000000
4 3 0.000001   5.0000000 10000.0000000 4.5000000
1 2 -1         -1.3416407 8.0000000 -0.9142134
0 10 0.5       -0.4472136 12.0000000 1.9142134
2 100 7        0.4472136 12.0000000 0.5000000
4 300 1        1.3416407 8.0000000 0.5000000
6 300 4
8 100 4
```

In column 1 the numbers 2, 4, 6, 8 have mean 5 and variance 5. In column 2 the numbers are 100 away from 200 on each side, so they end at 8 or 12.

## Understand The Problem

- One column never looks at another one.
- The result of a house depends on the other houses in its batch.
- A constant column ends as its `beta`, whatever `gamma` is.

> **Note:** The whole-number input is a trap: means and results have decimals, so they need arrays of their own.

## Coming Up With The Solution

### Example 1: three houses, one feature

Take a column 1, 4, 10 with gamma 2, beta 1 and a tiny eps. The mean is 5, the distances are -4, -1, 5 and the variance is 42 / 3 = 14, with root 3.742. So z is -1.069, -0.267, 1.336 and y is -1.138, 0.465, 3.673.

**Why this example?** You can check by hand that y has mean 1 and spread 2, exactly beta and gamma.

### Brute force

Pull out column after column and add up its numbers in a loop. It gives the right answer, but every one of the `N * D` steps runs in slow Python.

### Optimal

Average over axis 0, which leaves one number for each column, shape `(D,)`. Take that away from the table: NumPy lines `(D,)` up with every row. Average the squares of these distances over axis 0 for the variance, add eps, take the root and divide. Then multiply by gamma and add beta, which have shape `(D,)` too.

## Writing The Solution

Read the input, call `level_columns`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(N D) and the extra space is O(N D).

Common mistake: Leaving eps out because the samples in your head have some spread. One constant column and the network is full of `nan`.

**Rows go away, columns stay: average over the batch axis.**
