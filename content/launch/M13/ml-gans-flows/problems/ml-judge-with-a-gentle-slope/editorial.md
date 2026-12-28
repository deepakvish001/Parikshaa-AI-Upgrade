## Problem

**Compute the penalty that keeps a judge's input slope near length 1, together with its exact gradient by every weight.**

```text
Input          Output
1              1.000000
1 1 1 1 tanh   4.000000
1              0.000000
-1             2.000000
0.5
1
0
2
```

At the point 0 the slope is 2. The penalty is 1 and the pull on the slope is 2, which gives 4 for `W`, 0 for `b` and 2 for `a`.

## Understand The Problem

- The slope is taken by the photo, the gradients are taken by the weights.
- The mix number belongs to the real photo.
- A flat point costs `lam / n` but gives no direction.

> **Note:** A check with small steps is cheap: move one weight by 0.00001 to both sides and compare the change of P with your number.

## Coming Up With The Solution

### Example 1: one unit away from 0

Take softplus, W = 2, b = 0, a = 3, one point p = 0 and lam 1. The first slope is 0.5 and the slope of the judge is 3, so P = 4 and the pull is 4. The gradient by `a` is 4 · 2 · 0.5 = 4. By `b` it is 4 · 2 · 3 · 0.25 = 6. By `W` it is 4 · 3 · 0.5 = 6, because p = 0 closes the inner path.

**Why this example?** The gradient by `b` comes only from the second slope, so it shows the hidden path alone.

### Brute force

For each point and each weight, work out how the slope vector moves. With 1200 points, 40 numbers and 64 units this loops over millions of steps.

### Optimal

For the batch, compute u, both slopes of the bend, and g, the product of a times the first slope with the transposed `W`. The pull is v = 2 lam (length - 1) / (n length) times g. Let c be v times `W`. The gradient by `a` sums c times the first slope. The change by u is c times a times the second slope: its sum is the gradient by `b`. For `W`, add the outer path and the inner path through p.

## Writing The Solution

Read the input, call `slope_penalty`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n d h) and the extra space is O(n (d + h)).

Common mistake: Treating the first slope as a constant. Then `b` seems to have no effect at all.

**Follow every place where a weight enters the slope, also inside the bend.**
