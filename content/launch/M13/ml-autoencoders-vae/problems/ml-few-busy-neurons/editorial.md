## Problem

**Find the picture loss, the fine on busy neurons and the gradient of their sum for the encoder.**

```text
Input             Output
1                 0.62500000 0.13081204
2 1 1 0.25 1.00   0.50000000
1.000             0.37500000
-1.000            -0.25000000
0.000
0.000
1.000
0.000
```

The neuron is on half the time while the target is a quarter, so the fine pushes its bias down. The picture loss also wants a smaller output here, so both signals have the same sign.

## Understand The Problem

- The rate belongs to a neuron over the whole batch, not to one photo.
- The fine is zero only when the rate equals the target exactly.
- `W` and `b` get both signals; the fine does not touch `V` and `c`.

> **Note:** The fine joins the photos of a batch: changing one photo changes the gradient that all others give. Very small batches make the rates noisy.

## Coming Up With The Solution

### Example 1: one neuron, two photos

Activities 0.2 and 0.6 give the rate 0.4. With target 0.1 and weight 1, the pull is 0.9 / 0.6 - 0.1 / 0.4 = 1.25. Each photo gets half of it, 0.625, times its slope: 0.625 x 0.16 = 0.1 and 0.625 x 0.24 = 0.15.

**Why this example?** Both photos get the same pull but not the same gradient, because their slopes differ.

### Brute force

Follow the chain rule for each weight with loops over photos, neurons and numbers. It is right, but each step is a slow Python operation.

### Optimal

Let A = X W + b. The signal at H is (err V^T + pull) / n. Multiply by the slope H (1 - H) and then by X^T. For a stuck neuron 1 - H rounds to 0, and the pull would divide by it. But 1 - sigmoid(a) is sigmoid(-a), which keeps all its digits. Average that for 1 - r, and use it in the slope as well. The huge pull and the tiny slope then cancel to a normal number.

## Writing The Solution

Read the input, call `sparse_step`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n d h) and the extra space is O(n (d + h)).

Common mistake: Clipping the rate to escape from the division by zero. The gradient of a stuck neuron becomes almost zero, and the fine cannot wake it.

**Never work out a tiny number as 1 minus something close to 1.**
