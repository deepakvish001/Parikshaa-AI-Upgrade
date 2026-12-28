## Problem

**Repair the loss and its gradient so that they are finite and exact for every score up to 1000.**

```text
Input        Output
2            0.40546511
1 2          -0.23104906 0.23104906 -0.16666667
1 0 0 0      1000.00000000
1 2          1000.00000000 -1000.00000000 1.00000000
2 1 1000 1
```

In case 2 the scaled scores are 2000 and 1000. The right class is behind by 1000, so the loss is 1000: an ordinary number, though exp(1000) does not fit into a float.

## Understand The Problem

- The loss is a mean, so one packet with `inf` or `nan` spoils the batch.
- The two halves, loss and slopes, need separate care.
- The slope for `u` is zero when every chance is on the right class.

> **Note:** A float holds numbers up to about 1.8 · 10^308, and exp passes that at 709.78.

## Coming Up With The Solution

### Example 1: three numbers in the head

Scaled scores 800, 799, 0 and right class 1. Take 800 off: 0, -1, -800. The exponentials are 1, 0.367879 and 0, their sum 1.367879. The loss is log(1.367879) - (-1) = 0.313262 + 1 = 1.313262.

**Why this example?** Straight from the formula it would be inf / inf, and after the shift it is school maths.

### Brute force

For each packet work with differences of scores alone, class against class. That costs K times more and needs a rule for differences above 700.

### Optimal

Follow one packet and find the first broken value. There are three places: exp(u) in the sureness, exp of the scaled scores, and exp(u) again in the slope. Shift the scores by their largest, and read the loss as log of the sum less the shifted score of the right class, so that a chance of 0 never meets a log. Write the two parts with `u` using exponents of 0 or less.

## Writing The Solution

Read the input, call `loss_and_slopes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m · K) and the extra space is O(m · K).

Common mistake: Cutting scores off, or adding 1e-12 inside the log. The `nan` is gone, but a packet that should cost 1000 costs only 27.6.

**Rewrite the formula, never the numbers.**
