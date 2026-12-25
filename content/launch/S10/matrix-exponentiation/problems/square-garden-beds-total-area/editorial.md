## Problem

**Add the squares of the first `n` sides of a two-step recurrence.**

```text
Input       Output
5 1 1 1 1   40
```

With all four numbers equal to 1 the sides are the Fibonacci numbers 1, 1, 2, 3, 5 and the squares add to 40.

## Understand The Problem

- The rule is for sides, but the question is about their squares.
- The answer alone is taken modulo `1000000007`, so you may reduce at every step.
- `n` can be 10^18.

> **Note:** A matrix can only do linear work, so every product you need must already be an entry of the state.

## Coming Up With The Solution

### Example 1: growing by one rule

Take `a = 1`, `b = 2`, `p = 1`, `q = 1`. The sides are 1, 2, 3, 5 and the areas add to 39 for `n = 4`.

**Why this example?** It shows that the shortcut with neighbouring sides fails here, since 5 times 8 is 40.

### Brute force

Build each side and add its square. This is `O(n)` and cannot reach 10^18.

### Optimal

Let `x` be the newest side and `y` the previous one. The next side is `px + qy`. Its square is `p²x² + q²y² + 2pq·xy`, its partner square is `x²`, and the new product is `p·x² + q·xy`. The total grows by the new square. So (x², y², xy, total) is multiplied by one fixed matrix. Raise it to the power `n - 2`.

## Writing The Solution

Read the input, call `totalArea`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:square-garden-beds-total-area-run]]

The time complexity is O(64 · log n) and the extra space is O(1).

Common mistake: dropping the 2 in `2pq·xy`.

**If you need squares, carry the products too.**
