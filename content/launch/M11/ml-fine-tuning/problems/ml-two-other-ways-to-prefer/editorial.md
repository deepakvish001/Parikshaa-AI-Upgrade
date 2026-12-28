## Problem

**Find the value and the slopes of two preference losses, one on pairs and one on single answers.**

```text
Input                  Output
1                      0.06250000
1 2 2 0.50 1.00 1.00   -0.50000000
0.50                   0.50000000
-0.25                  -0.19661193 0.19661193
1.00 1.00
1 0
0.50 -0.50
```

The gap 0.75 is 0.25 short, so the loss is 0.0625 and the slope -0.5. The up and the down at log-ratio 1 have losses 0.268941 and 0.731059, mean 0.5.

## Understand The Problem

- A negative slope means that training raises this log-ratio, a positive one that it lowers it.
- The zero mark is never below 0.
- The weight balances the two kinds of thumbs when one of them is rare.

> **Note:** The log-sigmoid loss on pairs always asks for a larger gap. The squared loss does not, which protects a model whose pairs all agree.

## Coming Up With The Solution

### Example 1: three thumbs

Take z = 0, beta 1, c 1, one up at 0 and two downs at 0. Then the up has weight 2. Every sigmoid is 0.5, so the losses are 1, 0.5 and 0.5, mean 0.666667. The slopes are -0.5, 0.25 and 0.25: they add up to 0.

**Why this example?** At c = 1 the ups together push as hard as the downs together, which is the aim of the weight.

### Brute force

Go item by item with a branch for each thumb. The formulas are the same, only the loops are slow.

### Optimal

For pairs, `off` is the gap minus the target; the loss is its square and the slope `2 * off`. For singles use a sign, +1 or -1, and `x = sign * beta * (u - z)`. The loss is the weight times q, where q is the sigmoid of `-x`. With p the sigmoid of `x`, the slope is minus the product of weight, sign, beta, p and q.

## Writing The Solution

Read the input, call `two_ways`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m + n + k) and the extra space is O(m + n + k).

Common mistake: Finding q as 1 - p when p is close to 1: the digits are lost. Take the sigmoid of `-x` instead.

**Know what each loss wants: a target for pairs, a side of the zero mark for singles.**
