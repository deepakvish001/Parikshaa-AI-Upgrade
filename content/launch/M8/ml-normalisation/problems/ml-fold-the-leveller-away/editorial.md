## Problem

**Find one convolution that does the work of a levelling layer, a grouped convolution and another levelling layer.**

```text
Input                Output
2                    10.5000000 4.5000000 4.0000000 -2.0000000
1 1 1 1 2 1 0 0.01   2.0000000 -2.0000000 2.0000000
2.0 -1.0             14.0000000 2.0000000 3.0000000
3.0
1.0
3.99
4.0
0.5
2.0 1.0
2 2 2 1 1 0 1 0.01
2.0
3.0
1.0 0.0
0.99 3.99
1.0 2.0
0.0 1.0
0.0 1.0
0.99 0.99
1.0 1.0
0.0 0.0
2.0
4.0
```

In case 1 the last layer doubles the output after taking off 1. Weights (2, -1) become (4, -2) and the bias 3 becomes 4.5; the window (2, 1) gives 8 - 2 + 4.5 = 10.5.

## Understand The Problem

- With stored numbers no layer looks at the batch any more.
- A missing bias is 0, but the new one is mostly not 0.
- A group decides which input channels an output channel reads.

> **Note:** With zero padding the layer before could not be folded this way: at the border the zeros would come after the levelling, and its constant would be missing there.

## Coming Up With The Solution

### Example 1: one channel, a window of two places

Before: x + 3. Convolution: weights 2 and 5, no bias. After: times 10, plus 1. For x = (1, 1) the chain gives 4 and 4, then 28, then 281. Folded: weights 20 and 50, bias 10 · 3 · 7 + 1 = 211. And 20 + 50 + 211 = 281.

**Why this example?** It shows the constant 3 passing the sum 7 of the weights.

### Brute force

Probe the chain. A window of zeros gives the bias, a window with a single 1 gives one weight. Each probe runs all layers, so it costs the square of the number of weights.

### Optimal

Write both layers as factor and constant. The first layer's factors multiply the weights by input channel, and its constants, times the weights summed over the window, join the bias. The last layer's factor multiplies weights and bias by output channel. Groups only decide which input channel each column is.

## Writing The Solution

Read the input, call `fold_layers`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(P) for P weights and the extra space is O(P).

Common mistake: Not stretching the old bias, or reading the input channels of group 0 for every group.

**A chain of straight-line steps is one straight-line step; carry the constants along.**
