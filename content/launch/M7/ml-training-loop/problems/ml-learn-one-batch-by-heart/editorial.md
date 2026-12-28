## Problem

**Train one neuron on one batch and say whether it learned the rows, blew up or got stuck, and after how many steps.**

```text
Input              Output
1                  learned 2 0.250000
1 1 0.125 0.3 10
1 2
```

The row is `x` = 1, `y` = 2. The losses are 4, then 1, then 0.25. The bar is 0.3, so the answer is `learned` after 2 steps.

## Understand The Problem

- The loss after 0 steps counts: a model that is right from the start has learned in 0 steps.
- The loss after the last allowed step counts too.
- `w` and `b` both use the miss from before the step.

> **Note:** `stuck` does not always mean broken code. Two equal rows with different targets can never be learned, and one neuron cannot follow a bent line. But if even four sensible rows are not learned, stop and look before you pay for a long run.

## Coming Up With The Solution

### Example 1: one row, `x` = 2, `y` = 5

The rate is 0.05. At the start the miss is -5 and the loss is 25. The slope of `w` is 2 * -5 * 2 = -20 and of `b` it is -10, so `w` = 1 and `b` = 0.5. The answer is 2.5 and the loss is 6.25. Each step halves the miss.

**Why this example?** The miss shrinks by the same factor every time, which is how a healthy run looks.

### Brute force

Loops over rows and columns for every answer and slope. It is right, but slow when the batch grows.

### Optimal

Start from zeros. In each round work out all misses with `x @ w + b - y`, take the loss and ask the three questions in order. If none is true, get both slopes from that one miss array and move. The counter runs from 0 to `most`.

## Writing The Solution

Read the input, call `learn_by_heart`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(most * n * d) and the extra space is O(n + d).

Common mistake: Moving `w` first and then working out the miss again for `b`. The numbers look fine, but every step is a different one.

**If it cannot learn four rows, it will not learn four million.**
