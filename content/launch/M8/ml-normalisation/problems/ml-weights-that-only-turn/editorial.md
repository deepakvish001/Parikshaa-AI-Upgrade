## Problem

**Follow the length of weights whose loss sees only their direction, and find where it settles.**

```text
Input       Output
1           60.000000000
2 1 0.5 1   1.118033989 0.800000000 1.074569932
1.0 2.0     1.118033989 0.800000000 1.074569932
1.0 1.0
```

From length 1, decay leaves 0.5 and the step of length 1 comes in at a right angle: 0.25 + 1 = 1.25. The rate is 1 / 1.25 = 0.8.

## Understand The Problem

- `size` is the gradient's length at weight length 1 only.
- `settled` does not depend on the first length.
- `turn` depends on `lr * decay` alone.

> **Note:** So decay under a norm layer does not make the model simpler. It keeps the weights short, and with them the effective rate high.

## Coming Up With The Solution

### Example 1: lr 0.5, decay 0.4, size 2, length 1

p is 0.2, so decay leaves 0.8. The step has length 0.5 · 2 / 1 = 1. New squared length 0.64 + 1 = 1.64. Settled: squared length 1 / √0.36 = 1.667. The turn has cosine 0.8: 36.87 degrees.

**Why this example?** It uses the numbers 0.6, 0.8 and 1, so the right angle can be seen.

### Brute force

Keep a vector in the plane and step until nothing changes. It is right, but slow for thousands of vectors, and a search for the settled length needs extra digits.

### Optimal

Moving along the weight changes nothing, so the gradient has no part along it. Twice the weight makes the same move half as large in direction, so the gradient halves. Pythagoras gives the next squared length. Iterate for all vectors together until it stands still. New equal to old gives the squared settled length `lr * size / sqrt(p * (2 - p))`.

## Writing The Solution

Read the input, call `turning_life`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(M / (lr · decay)) at most and the extra space is O(M).

Common mistake: Writing `1 - (1 - p)^2` as it stands. For p near 10 to the -12 only about four digits survive.

**Under a norm layer the length of a weight is only a hidden learning rate.**
