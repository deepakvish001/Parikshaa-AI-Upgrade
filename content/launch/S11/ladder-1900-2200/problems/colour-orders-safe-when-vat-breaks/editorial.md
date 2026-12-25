## Problem

**Count the pigment sets that can still be made after any one vat breaks.**

```text
Input     Output
2 4       2
1 1 2 3
```

For `{1}` there are two vats with blend 1. For `{2}` there is one vat, blend 2. For `{1, 2}` all four vats are usable and each pigment appears at least twice.

## Understand The Problem

- An order `T` may use exactly the vats whose blend is a subset of `T`.
- Using all of them is best, so no choice is left.
- If some pigment of `T` is in only one usable vat, that vat breaking kills the order.

> **Note:** An order is safe exactly when every pigment of `T` is in at least two usable vats.

## Coming Up With The Solution

### Example 1: three vats that overlap

Take blends 3, 1 and 2 with two pigments. For `{1}` only blend 1 fits, so it is not safe. For `{2}` only blend 2 fits. For `{1, 2}` pigment 1 is in blends 3 and 1, and pigment 2 is in blends 3 and 2, so the order is safe and the answer is 1.

**Why this example?** It shows that a set can be safe although its subsets are not.

### Brute force

For each of the `2^k` sets, look at all `n` vats. That is about 26 billion checks.

### Optimal

For each set keep `once` and `twice`: the pigments in at least one and in at least two vats that fit. Start with the vats equal to the set itself. Then add one bit at a time: the set with bit `j` takes in the set without it. These two groups of vats never share a vat, so the merge is `twice = t1 | t2 | (o1 & o2)` and `once = o1 | o2`. Count the sets with `twice == T`.

## Writing The Solution

Read the input, call `safeOrders`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:colour-orders-safe-when-vat-br-run]]

The time complexity is O(n + k · 2^k) and the extra space is O(2^k).

Common mistake: looping over the sets outside and the bits inside. A vat then arrives by several paths and is counted as two vats.

**Sum over subsets works for any merge that counts each item exactly once, not only for plain addition.**
