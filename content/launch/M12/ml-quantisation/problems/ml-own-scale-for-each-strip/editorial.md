## Problem

**Round one weight matrix with one scale in all, one scale a row and one scale a group, and compare the three mean squared errors.**

```text
Input                      Output
1                          0.620000000 0.245000000 0.020000000
2 4 3 2
9.000 3.000 6.000 1.600
3.000 1.000 1.000 -1.000
```

The 9 in row 1 forces scale 3 on everybody, and the ones of row 2 vanish; with its own scale row 2 is exact, and groups also save most of the 1.6.

## Understand The Problem

- The mean is over all numbers of the matrix in every way, not over the strips.
- A group belongs to one row; the last one may be shorter.
- A strip of zeros has no error and needs no scale.

> **Note:** Smaller strips are not free. Each scale is stored too: groups of 32 weights with a 16-bit scale add half a bit to every weight.

## Coming Up With The Solution

### Example 1: two shelves

Take b = 2, g = 1 and the rows (8, 2) and (1, 1). Whole: scale 8, so 2, 1 and 1 become 0 and the error is (4 + 1 + 1) / 4 = 1.5. Row: only the 2 is lost: 4 / 4 = 1. Group: every number has its own scale: 0.

**Why this example?** With two bits a number is kept or lost, so the effect of each scale is plain to see.

### Brute force

Cut lists out of the matrix and run a Python loop over each strip. The number of steps is the same, but each one is slow.

### Optimal

Write one helper that takes the largest size for every number, in any shape that broadcasts to the matrix. Whole gives it one number and row an `r` by 1 column. For groups, take the maximum of each block of columns and repeat it by the block's length. Replace a largest size of 0 by 1.

## Writing The Solution

Read the input, call `three_errors`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(r * c) and the extra space is O(r * c).

Common mistake: Averaging the errors of the groups. The short last group then weighs as much as a full one.

**A scale is shared, so share it only among numbers of similar size.**
