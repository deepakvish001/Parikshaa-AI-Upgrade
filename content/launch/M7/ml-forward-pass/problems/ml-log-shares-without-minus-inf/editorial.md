## Problem

**Give the log of every softmax share, and the mean loss, without losing far scores.**

```text
Input      Output
1          500.346574
2 3        -0.693147 -0.693147 -inf
1 1 -inf   0.000000 -1000.000000 -1000.000000
1000 0 0
0 1
```

Two equal classes give `log(1/2)`. A class 1000 below the leader has log share -1000, although its share is far too small to store.

## Understand The Problem

- `-inf` marks a class that takes no share.
- Only gaps inside a row matter; rows never touch each other.
- The loss reads one number per row, at the right class.

> **Note:** Adding a tiny number before the log only hides the trouble. The loss then stops growing, however wrong the network is.

## Coming Up With The Solution

### Example 1: one row of two classes

Scores 3 and 803, right class 0. The largest is 803, so the gaps are -800 and 0. The sum of `exp` is 0 + 1 = 1 and its log is 0. The log shares are -800 and 0, and the loss is 800.

**Why this example?** The share of class 0 is stored as 0, yet its log share comes out exactly.

### Brute force

Numbers with 30 digits and huge powers of ten can follow the formula directly. That is right, but such arithmetic runs in software and is far slower than arrays.

### Optimal

The log of a fraction is the log of the top minus the log of the bottom, and the log of `exp(z)` is `z` itself. Take away the row's largest score first, because this changes no share. Every `exp` is now at most 1 and one of them is exactly 1, so the log of the sum is finite.

## Writing The Solution

Read the input, call `log_shares`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n c) and the extra space is O(n c).

Common mistake: Using one largest score for the whole table. A row far below it gets a sum of 0.

**Never store a share when what you need is its log.**
