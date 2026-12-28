## Problem

**For every position, measure how far apart two players' choices are, once with each player's shares as the weights.**

```text
Input      Output
2          499.306852819 0.693147181
2 2        0.462117157 0.462117157
0 0        0.000000000 0.000000000
2 1
1000 0
1 2
1 3
5 5 5
-7 -7 -7
```

In row 1 the second player nearly never picks move 2, while the first picks it half of the time, so the first gap is about 499 and the second only 0.69.

## Understand The Problem

- Rows are positions and columns are moves, so every sum runs along a row.
- Only differences of scores inside a row matter, not their size.
- Both gaps are 0 or more, and 0 only when the shares agree.

> **Note:** These are the two directions of the KL divergence. The first punishes $q$ for dropping what $p$ uses; the second punishes $q$ for using what $p$ drops.

## Coming Up With The Solution

### Example 1: one position, two moves

Scores 0, 0 against 2, 0. The shares are 0.5, 0.5 and 0.881, 0.119, and their logarithms -0.693, -0.693 and -0.127, -2.127. First: 0.5 x (-0.566) + 0.5 x 1.434 = 0.434. Second: 0.881 x 0.566 - 0.119 x 1.434 = 0.328.

**Why this example?** The same two players give two different numbers.

### Brute force

Use the formulas as they stand with 50-digit numbers of any exponent. It is right, but each exponential and logarithm is slow, and there are 80,000 scores.

### Optimal

Subtract the largest score of each row; the shares stay the same and no exponential is above 1. The logarithm of a share is the shifted score minus the logarithm of the row's sum. That sum is at least 1, so nothing breaks. A share that rounds to 0 is then only a weight of 0 on a finite number.

## Writing The Solution

Read the input, call `two_gaps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n k) and the extra space is O(n k).

Common mistake: Making the shares first. A score of 1000 overflows, and a tiny share becomes 0 before its logarithm is taken.

**Stay with logarithms, and use the exponential only for the weights.**
