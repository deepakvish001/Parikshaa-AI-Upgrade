## Problem

**Find how many complete square layers, starting from side a, fit in N ladoos, and how many ladoos remain.**

```text
Input   Output
4       4 5
35 1    3 10
60 3    1 1
10 3    6 9
100 1
```

In the first case the layers need 1, 4, 9 and 16 ladoos, 30 in all. The next layer needs 25, but only 5 remain.

## Understand The Problem

- The first layer is `a * a`, not 1. Every next side is 1 bigger.
- A layer counts only when it is complete.
- If even `a * a` is more than N, the answer is 0 layers and N ladoos left.

> **Note:** N can be 10^15, so all values must be 64-bit.

## Coming Up With The Solution

### Example 1: a pyramid that starts at side 2

Take N = 40 and a = 2. Layer of 4 leaves 36, layer of 9 leaves 27, layer of 16 leaves 11. The next needs 25, so it stops. The answer is 3 layers and 11 left.

**Why this example?** The start is not 1, so the formula must subtract the layers that are missing above.

### Brute force

Add one layer at a time while it fits. A case can need about 140000 layers, and 10^4 cases make more than a billion steps.

### Optimal

Call S(x) the sum of the first x squares, S(x) = x(x+1)(2x+1)/6. The layers from side a to side a+m-1 use S(a-1+m) - S(a-1) ladoos, because we remove the squares below a. Each added layer is positive, so the cost only grows with m. That means all m that fit come first and all that do not come after. Binary search finds the last m that fits, in about 18 steps.

## Writing The Solution

Read the input, call `ladooLayers`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-ladoo-square-layers-from-run]]

The time complexity is O(t log N) and the extra space is O(1).

Common mistake: subtracting S(a) instead of S(a-1), which throws away the top layer itself. Another is using `<` when a perfect fit is allowed.

**A run of squares is one prefix sum minus another, and a growing cost can be binary searched.**
