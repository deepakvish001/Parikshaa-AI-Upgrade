## Problem

**Give the weights after a huge number of training steps, and the ridge price that has the same effect in each direction of the data.**

```text
Input        Output
1            1.500000000 1.875000000
2 2 0.25 2   2 0.666666667 1.633333333
2 0
0 1
4 8
```

The strong direction has learned 75 percent and the weak one only 23.4 percent. The weak one needs the larger price, 1.633.

## Understand The Problem

- The strength is the squared singular value divided by `n`.
- Weights along a direction of strength 0 stay at 0 for ever.
- The prices do not depend on `y`.

> **Note:** For a weak direction, `(1 - s·m)^T` is about `1 - s·m·T`, and the price is about `1 / (s·T)`. So twice as many steps are like half the price.

## Coming Up With The Solution

### Example 1: one direction

Strength 1, step 0.1, 2 steps. What is left is 0.9 · 0.9 = 0.81, so the share is 0.19. The price is 0.81 / 0.19 = 4.263. The rule of thumb says 1 / 0.2 = 5.

**Why this example?** It shows that the rule of thumb is near, but not the answer.

### Brute force

Run the training. With 10^9 steps on 100,000 numbers this is 10^14 multiplications for one case.

### Optimal

Write `X` as directions with `np.linalg.svd`. Along one of them the missing part is multiplied by `1 - s·m` in each step, so after `T` steps the share is `1 - (1 - s·m)^T`. Multiply the least squares part `(u · y) / size` by it and add up the directions. Ridge has the share `m / (m + λ)`, so `λ = m · left / share`. `log1p` and `expm1` keep the digits when `s·m` is tiny.

## Writing The Solution

Read the input, call `stop_early`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n d · min(n, d)) and the extra space is O(n d).

Common mistake: Keeping directions that are 0 but for rounding. Their size is about `1e-15`, and they appear as extra prices.

**Time and price are two ways to say how much of a weak direction to believe.**
