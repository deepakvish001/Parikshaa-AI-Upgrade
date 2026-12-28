## Problem

**Apply the named activation to every score, and give an ordinary number even for scores as far as −1000 and 1000.**

```text
Input                      Output
3                          0.500000 0.880797 0.268941
sigmoid 3                  0.462117 -0.964028 1.000000
0.0000 2.0000 -1.0000      0.000000 0.000000 2.500000
tanh 3
0.5000 -2.0000 1000.0000
relu 3
-3.0000 0.0000 2.5000
```

Sigmoid of 2 is 1 / (1 + 0.135335) = 0.880797. Tanh of 1000 is 1 to every printed decimal, and relu turns −3 into 0.

## Understand The Problem

- The same function is used on each score alone, so the output has the shape of the input.
- Sigmoid of 0 is 0.5, but tanh of 0 is 0.
- A sigmoid or tanh output can print as exactly 0 or 1 when the score is large.

> **Note:** Near zero these two curves are steep, and far away they are nearly flat. Relu is not flat on the right side.

## Coming Up With The Solution

### Example 1: three scores by hand

Take the scores −1, 0 and 1. Relu gives 0, 0, 1. Sigmoid gives 0.269, 0.5, 0.731. Tanh gives −0.762, 0, 0.762.

**Why this example?** The score and its opposite show the balance: the two sigmoids add up to 1, and the two tanh values add up to 0.

### Brute force

Loop over the scores and handle each one, with special cases far from zero. It is right, and slow only because of the Python loop.

### Optimal

Floats end near 1.8 · 10^308, so `exp` of anything above about 709.78 is `inf`. With `small = exp(-|z|)`, which is never above 1, sigmoid is `1 / (1 + small)` for positive scores and `small / (1 + small)` for negative ones. `np.tanh` takes the same care inside.

## Writing The Solution

Read the input, call `bend`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Trusting a formula because it is right on paper. `exp(z) / (1 + exp(z))` is the same sigmoid, but at 1000 it is `inf / inf`, so `nan`.

**Choose the form in which the exponential can only shrink.**
