## Problem

**Compute attention whose weights are one softmax map minus a factor times another, then normalise every head by itself.**

```text
Input         Output
1             0.424263 -0.565685
2 1 1 2 0.5   0.513083 -0.486563
0 0 0 0
0 0
0 2
0 0
0 1
3 -4
9 0
```

Token 0 gets (1.5, -2), whose root mean square is 1.767767, so half of its scaled form is (0.424263, -0.565685).

## Understand The Problem

- Each map is a full softmax of its own and adds up to 1; their difference may be negative.
- The factor belongs to a head, the start value to all of them.
- The normalising step sees only the `e` numbers of one token in one head.

> **Note:** The factor may lie above 1 or below 0. Nothing is clipped.

## Coming Up With The Solution

### Example 1: three words and equal noise

Map 1 is (0.5, 0.3, 0.2), map 2 is (0.1, 0.5, 0.4) and the factor is 0.5. The difference is (0.45, 0.05, 0). The first word held half of map 1. Now it holds 0.45 of the 0.5 that is left, which is 90 percent.

**Why this example?** It shows that words which both maps like nearly disappear, while the word only map 1 likes stays.

### Brute force

Loop over tokens, heads, maps and heard words. For 500 tokens and 4 heads that is about a million scores of 4 products each: right, but slow in plain Python.

### Optimal

Reshape to `(n, H, 2, d)`, so one `einsum` gives scores of shape `(H, 2, n, n)`. Set the future to minus infinity, subtract each row's maximum, take `exp` and divide by the sum. Work out one factor a head, subtract, and multiply by the values. Then take the mean of the squares over the last axis alone.

## Writing The Solution

Read the input, call `difference_attention`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n^2 · H · (d + e)) and the extra space is O(n^2 · H).

Common mistake: Subtracting the scores and taking one softmax. That gives only positive weights, so noise is made smaller but never cancelled.

**Subtract finished maps, not scores, and give every head its own factor and its own size.**
