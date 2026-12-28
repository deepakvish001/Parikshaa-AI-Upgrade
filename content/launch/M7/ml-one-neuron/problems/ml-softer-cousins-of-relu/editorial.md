## Problem

**For a named activation, give its value and its slope at every score, even at scores of 1000.**

```text
Input                   Output
2                       -0.200000 0.000000 3.000000
leaky 0.10 3            0.100000 0.100000 1.000000
-2.0000 0.0000 3.0000   -1.264241 5.000000
elu 2.00 2              0.735759 1.000000
-1.0000 5.0000
```

Leaky multiplies -2 by 0.1 and keeps 3 as it is. At 0 it uses the left slope, 0.1.

## Understand The Problem

- The number `a` matters only for `leaky` and `elu`.
- At exactly 0 both of these take the slope `a`.
- The slopes of `gelu` and `silu` can be negative or a little above 1.

> **Note:** Training moves weights by slopes. A slope that is not 0 on the left lets a neuron with negative scores still learn.

## Coming Up With The Solution

### Example 1: softplus at 3

e to the power 3 is 20.0855, so the value is the log of 21.0855, which is 3.0486. The other form gives 3 plus the log of 1.0498, that is 3 + 0.0486. The slope is 20.0855 / 21.0855 = 0.9526.

**Why this example?** Both forms agree at a small score, but only the second one still works at 1000.

### Brute force

Take the scores one by one, choose the formula by the sign and use the math module. It is right, and slow in Python for long arrays.

### Optimal

Write each value and slope as a formula on the whole array. The product rule gives the slopes of `gelu` and `silu`; the slope of `softplus` is the sigmoid. Keep every power at 1 or below: use the smaller of z and 0 for `elu`, and minus the size of z for `softplus`.

## Writing The Solution

Read the input, call `bend`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Writing `softplus` as the log of 1 plus e to the z. At 1000 the power is infinity, though the true answer is just 1000.

**Find the slope on paper, then rewrite the formula so that no power can grow.**
