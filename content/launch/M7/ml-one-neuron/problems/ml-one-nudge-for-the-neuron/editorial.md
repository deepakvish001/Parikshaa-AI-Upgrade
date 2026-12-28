## Problem

**Move the weights and the bias of a sigmoid neuron by one gradient-descent step and report the loss before it.**

```text
Input             Output
1                 0.250000 0.000000 1.000000 -2.000000
2 2 4.000 0.000
0.000 0.000
2.000 0.000 1
0.000 4.000 0
```

Both rows give p = 0.5. Their numbers are -0.125 and 0.125, so the bias stays; the slopes of the weights are -0.25 and 0.5, and 4 times that is taken off.

## Understand The Problem

- `lr` multiplies the slopes, not the loss.
- The loss belongs to the old weights.
- The mean is over rows, never over columns.

> **Note:** When p is almost 0 or 1, the link p(1 - p) is almost 0. A neuron that is sure and wrong then hardly learns.

## Coming Up With The Solution

### Example 1: a single row

x = 3, y = 0, w = 0, b = 0, lr = 2. Then p = 0.5 and the loss is 0.25. The row's number is 2 times 0.5 times 0.25 = 0.25. The slope of w is 0.75 and of b 0.25, so w becomes -1.5 and b becomes -0.5.

**Why this example?** One row shows all the links of the chain with easy numbers.

### Brute force

For every row and every weight multiply the links and add. It is right, but in Python two nested loops are slow for a big table.

### Optimal

The links $2(p - y)$, $p(1 - p)$ and $1/n$ are the same for all weights of a row, so compute them once per row. Their sum is the slope of `b`. The slope of weight j is column j of `X` times these numbers, so `X` transposed times the vector gives all of them.

## Writing The Solution

Read the input, call `nudge`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n * d) and the extra space is O(n + d).

Common mistake: Changing `w` first and then using it for the slope of `b`. Both slopes belong to the same old point.

**One number per row carries the whole error back; the inputs only share it out.**
