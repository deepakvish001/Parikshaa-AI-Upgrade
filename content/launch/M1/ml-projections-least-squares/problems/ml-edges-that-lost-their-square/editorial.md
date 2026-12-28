## Problem

**Repair a program that makes columns orthonormal so that it also works when they are nearly parallel.**

```text
Input   Output
1       0.000000000000000 1.000000000000000
2 2     1.000000000000000 0.000000000000000
0 5
2 -1
```

Taking the shadow (0, -1) from (5, -1) leaves (5, 0), a long rest. Nothing cancels here, so even the broken program is right.

## Understand The Problem

- The formula is fine; the digits are not.
- A small rest is normal and must be kept, not dropped.
- The sign rule makes the result one fixed table, apart from the last digits.

> **Note:** One round is called classical Gram-Schmidt. Its error grows with the square of how nearly parallel the columns are; for one shadow at a time it grows only in proportion.

## Coming Up With The Solution

### Example 1: how a small error grows

A column of length 1 keeps a rest of length 0.00000001. The subtraction is off by about 1e-16, which looks like nothing. Dividing by 1e-8 makes the rest 100 million times longer, and the error becomes 1e-8. The next columns use this bent arrow and add to the error.

**Why this example?** It shows that the harm is done by the division, not by the subtraction.

### Brute force

Work with 70 digits. The angles are right, but each step is hundreds of times slower.

### Optimal

After the first round the rest is short, and so are the shadows still hidden in it. Work out these shadows from the rest and take them away. This time almost nothing cancels, so the new error is about 1e-16 of the rest itself. Two rounds are enough while the columns keep more than rounding dust.

## Writing The Solution

Read the input, call `square_corners`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m · n^2) and the extra space is O(m · n).

Common mistake: Doing the second round with the column of A. It takes the full shadows away once more instead of the small ones that stayed.

**When most of a number cancels, look at the rest again before you stretch it.**
