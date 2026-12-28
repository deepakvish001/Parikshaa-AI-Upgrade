## Problem

**For each answer length, find the share of the largest step in the whole rise and the place where the mark is reached.**

```text
Input                  Output
1                      0.500000000 1.750000000
3 2 0.5000             0.666666667 2.218750000
10 100 1000
0.2000 0.6000 1.0000
1 2
```

Per token the two steps are equal. With answers of 2 tokens the same model puts two thirds of its rise into the last step, and nothing about the model has changed.

## Understand The Problem

- The jump is a share, so it can be compared between lengths whose values are of very different size.
- The crossing lies on the axis of $\log_{10} N$, and the piece between two sizes is straight on that axis.
- A longer answer never crosses earlier than a shorter one.

> **Note:** This does not prove that no ability is ever sudden. It says that an all-or-nothing score alone is no proof.

## Coming Up With The Solution

### Example 1: a longer answer

Take p = 0.5, 0.8, 1 at sizes 1, 10, 100, with k = 3 and mark 0.4. The values are 0.125, 0.512 and 1. The steps are 0.387 and 0.488 out of 0.875, so the jump is 0.558. The mark lies (0.4 - 0.125) / 0.387 = 0.711 of the way from 0 to 1.

**Why this example?** The larger token step comes first, yet the larger answer step comes last.

### Brute force

Exact fractions follow the definition and lose nothing, but their numbers grow to thousands of digits. Two million of them are far too slow.

### Optimal

Divide a row by its last value: $A_k(i) / A_k(n) = (p_i / p_n)^k$. The share does not change, the last entry is 1 and the bottom is $1 - (p_1 / p_n)^k$, which is never 0. For the crossing the true powers are fine, since the mark is at least 0.0001. The first column at the mark and the one before it give the straight piece.

## Writing The Solution

Read the input, call `measure_the_jump`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · m) and the extra space is O(n · m).

Common mistake: Taking the powers first and the ratio afterwards. For long answers that is 0 divided by 0.

**Before you praise a jump, change the ruler and look again.**
