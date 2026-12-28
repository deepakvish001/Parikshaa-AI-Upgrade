## Problem

**Make the codes from the given noise, and find how each photo's mean loss moves with its means and log variances.**

```text
Input     Output
1         2.000000
2 1 1 1   0.000000
1         0.000000
0         2.000000
1
-1
2
2
```

The two slopes 4 and -4 cancel for the mean, but each one meets noise of its own sign, so the log variance still gets 2.

## Understand The Problem

- The noise is an input, like the pixels; nothing is drawn inside the function.
- The mean is over the draws only. Each photo keeps its own gradient.
- `logvar` is the logarithm of the variance, not of the standard deviation.

> **Note:** The network gives a logarithm because any number is allowed there, while a variance must be positive.

## Coming Up With The Solution

### Example 1: one code number, one draw

Let the mean be 1, the log variance 2 log 3, about 2.197, and the noise 2. The standard deviation is 3 and the code is 7. Say the slope of the loss at 7 is 5. The gradient by the mean is 5. By the log variance it is 5 times 0.5 times 3 times 2, which is 15.

**Why this example?** With a spread of 3, leaving out the half, the spread or the square root each gives a different number.

### Brute force

Loop over draws, photos and code numbers and work out each slope with sums over the pixels. It is right but takes `S * n * k * d` slow steps.

### Optimal

The spread is `exp(logvar / 2)`. By the chain rule the code moves by 1 when the mean moves by 1, and by half the spread times the noise when the log variance moves by 1. Call `loss_slope` once for all draws, multiply, and average over axis 0.

## Writing The Solution

Read the input, call `draw_and_send_back`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(S * n * k * d) and the extra space is O(S * n * (k + d)).

Common mistake: Averaging the slopes first and then multiplying by the average noise. In sample 1 that gives 0 and hides the pull on the spread.

**Throw the dice outside, and what is left inside has a slope.**
