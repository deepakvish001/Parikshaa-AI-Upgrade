## Problem

**For many borders at once, find the cost of rows inside the street and the slope that says how to improve each border.**

```text
Input           Output
1               0.583333333 0.166666667 0.333333333 0.666666667
3 2 2 0.5 0.5   0.583333333 -0.333333333 -0.833333333 -0.500000000
1 0 1
0 2 -1
2 1 1
0 1 0
1 0 -1
```

Border 1 pays for the second row only, yet the first row also pushes with half a share, because it sits exactly on the corner.

## Understand The Problem

- A row on the correct side still pays when its margin is below 1.
- A row on the corner pays 0 but can still push, by the share `corner`.
- The penalty belongs to the weights only, never to the bias.

> **Note:** At a corner a curve has many lines that touch it from below. Each of them is a valid slope, called a subgradient, and `corner` picks one.

## Coming Up With The Solution

### Example 1: one weight, two rows

`w` is 0.5, `b` is 0, `lam` is 1. Row 1 is 2 with label 1: margin 1, on the corner. Row 2 is 1 with label -1: margin -0.5, pays 1.5. The cost is 0.125 + 0.75 = 0.875. With `corner` 0.5 the pushes are 1 and -1, so the slope is 0.5.

**Why this example?** It has a row on the corner and a row on the wrong side.

### Brute force

Three loops: borders, rows, numbers. A large test needs 18 million multiplications, too slow in plain Python.

### Optimal

`X @ W.T` has shape `(n, m)`; adding `B` adds each bias to its own column. Multiply by the labels as a column to get the margins. Build the shares from comparisons with 1. The sum of `share * y * x` over the rows is again a matrix product, of shape `(m, d)`. Divide by `n` and add `lam * W`.

## Writing The Solution

Read the input, call `street_penalty`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m · n · d) and the extra space is O(n · m).

Common mistake: Multiplying by `y` with shape `(n,)`: it fails, or mixes rows with borders when `n` equals `m`. Use `y[:, None]`.

**Rows safely outside the street have no say; only those inside or on its edge move the border.**
