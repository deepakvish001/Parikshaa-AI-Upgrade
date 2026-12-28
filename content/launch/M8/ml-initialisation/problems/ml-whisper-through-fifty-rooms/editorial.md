## Problem

**Say how loud the signal and the gradient are in a very deep network, from widths, weight variances and activations alone.**

```text
Input               Output
2                   -1.00000000 -1.00000000 -1.19897000 0.00000000
2                   1.00000000 1.00000000 0.00000000 0.00000000
10 5 2
0.100000 0.004000
RR
1
5 3
20.000000
N
```

In case 1 the signal has mean square 1, then 0.01. The root of 0.01 is 0.1, and its logarithm is -1.

## Understand The Problem

- Forward loudness belongs to `z`, before the layer's own ReLU.
- The gradient at layer `L` is given: loudness 0.
- The four numbers are the end, the quietest place, the gradient's end and its loudest place.

> **Note:** Forward the incoming width counts, backward the outgoing one. With widths that change, no single variance keeps both steady. That is why Xavier takes the average of the two.

## Coming Up With The Solution

### Example 1: three layers without ReLU

Widths 4, 4, 4, 4 and variances 0.25, 0.025, 2.5. The factors are 1, 0.1 and 10. The mean squares are 1, 0.1 and 1, so the loudness is 0, -0.5 and 0. The quietest is -0.5.

**Why this example?** The end looks healthy although the middle was quieter.

### Brute force

Multiply the factors of every layer from the start with exact fractions. The numbers get longer with each layer, and 50,000 layers would never finish.

### Optimal

Take logs. Each layer adds one number, so a running sum from the left gives every forward value. A running sum from the right gives the gradient. Halve the sums, because the root halves a logarithm.

## Writing The Solution

Read the input, call `whisper`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(L) and the extra space is O(L).

Common mistake: Multiplying first and taking the log at the end. After some hundred layers the product is 0 or infinity.

**Multiply in your head, add in the computer.**
