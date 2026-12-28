## Problem

**Find the largest equal hidden width whose parameters fit into the budget, and what is left over.**

```text
Input          Output
3              6 7
4 3 2 1 100    8 4
10 2 1 0 100   0 10
5 5 3 1 10
```

With 4 inputs, 3 outputs and two hidden layers the count is `h*h + 9*h + 3`. It is 93 for a width of 6 and 115 for 7.

## Understand The Problem

- Between two hidden layers there are `h * h` weights.
- With biases the output layer has `c` more numbers, whatever `h` is.
- If nothing fits, the whole budget is left.

> **Note:** This is why deep wide networks fill memory so fast: twice the width needs almost four times the parameters.

## Coming Up With The Solution

### Example 1: a tiny checker

Take 2 inputs, 1 output, 3 hidden layers, no bias, budget 50. The count is `2*h*h + 3*h`. The root part is 9 + 400 = 409, whose whole root is 20. Then (20 - 3) // 4 = 4. A width of 4 uses 32 + 12 = 44 and leaves 6; a width of 5 needs 65.

**Why this example?** The root is not whole, so it shows both steps of rounding down.

### Brute force

Trying every width is right, but for a budget of a billion billion the width can pass 100 million, and one hidden layer allows far more.

### Optimal

Add the layers into $a h^2 + b h + k$, where `a = depth - 1`, `b = d + c + bias * depth` and `k = bias * c`. Solve for `h` with `math.isqrt` and whole-number division, which are exact. If `depth` is 1 there is no square, so divide by `b`.

## Writing The Solution

Read the input, call `widest_hidden`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for each case and the extra space is O(1).

Common mistake: Using a decimal square root. A budget one short of a full network then looks big enough.

**Count with `h` left open, then solve the count for `h`.**
