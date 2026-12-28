## Problem

**Among K cut lines, find the one with the smallest mean squared error, and split that error into cutting and rounding.**

```text
Input                             Output
1                                 3 0.536666667 0.426666667 0.110000000
6 2 5
2.20 -2.00 1.80 0.30 -0.10 4.00
```

The line 2.4 cuts only the 4, and it brings the marks close to 2.2, -2 and 1.8, which a line at 4 rounds badly.

## Understand The Problem

- Both parts are divided by `n`, so together they are the error.
- A number exactly on the line is not cut.
- The error does not fall and rise only once; small waves appear when numbers cross from one mark to the next.

> **Note:** The best line depends on the bits. With more bits the marks are close anyway, so it pays to cut less.

## Coming Up With The Solution

### Example 1: four numbers, one far away

Take 1, 1, -1, 5 with b = 2 and K = 5. Line 1 is exact for the first three and cuts the 5: 16 / 4 = 4. Line 5 rounds the first three to 0: 3 / 4 = 0.75. Line 4 loses 3 on them and 1 on the 5: 4 / 4 = 1. Line 5 wins.

**Why this example?** It shows that cutting is not always right: a far number costs its distance squared.

### Brute force

Loop over the numbers for each line. With 100,000 numbers and 400 lines that is 40 million rounds in Python, too slow.

### Optimal

Take the sizes once, since both sides are alike. For each line divide the whole array by the gap, round, cap at `top` and multiply back; the dot product of the misses with themselves gives the error. Keep all errors, take the first one that is close enough to the smallest, and split only that one.

## Writing The Solution

Read the input, call `best_line`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n * K) and the extra space is O(n + K).

Common mistake: Stopping at the first rise of the error. A small wave can hide a much better line further out.

**Pay a little at the tails when it saves more in the middle.**
