## Problem

**Run a dense layer whose weights are stored as a length and a direction, and share the slope of the weights between the two.**

```text
Input   Output
1       22.0000000
1 1 2   4.4000000
10      -1.2800000 0.9600000
3 4
1 2
2
```

The weight is 10 long in the direction (0.6, 0.8). Of the slope (2, 4), 4.4 lies along it and goes to `g`; the rest, (-0.64, 0.48), goes to `v`, times 2.

## Understand The Problem

- Each unit has its own length: `K` lengths, not one and not `D`.
- Making `v` ten times longer leaves `Y` as it is and makes its slope ten times smaller.
- With `g` equal to 0 the slope for `v` is 0, while the slope for `g` is not.

> **Note:** Because each step stands at a right angle to `v`, plain steps can only make `v` longer, never shorter.

## Coming Up With The Solution

### Example 1: one unit, two inputs

Take v = (0, 2), g = 6 and r = (5, 7). The unit row is (0, 1), so w = (0, 6). The slope for `g` is 7. Without that part (5, 0) remains, and times 6 / 2 the slope for `v` is (15, 0). Its dot product with v is 0.

**Why this example?** With `v` on an axis you can read both parts of r without any sum.

### Brute force

Work out how each of the `D` weights moves with each of the `D` stored numbers and add up. That is right, but it costs `K * D * D` steps for something that is one dot product a row.

### Optimal

Divide each row of `v` by its own length, with the axis kept. Then `W` is `g` times these unit rows. After `r = dY.T @ X`, one dot product a row gives the slopes for `g`. Take that much of the unit row away from `r` and scale the rest by `g / length`.

## Writing The Solution

Read the input, call `two_knobs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(N K D) and the extra space is O(N K + K D).

Common mistake: Passing the whole of `r` on to `v`. The test at home may still fall in loss, but `v` then also moves along itself, which changes nothing in the output.

**Split the slope: the part along `v` is for the length, the part across it for the direction.**
