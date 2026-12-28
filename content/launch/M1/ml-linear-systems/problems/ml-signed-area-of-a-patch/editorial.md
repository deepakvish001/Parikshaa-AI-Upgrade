## Problem

**Give the sign of the signed volume of `n` arrows and the natural log of its size.**

```text
Input   Output
2       1 1.609438
2       -1 1.609438
3 1
1 2
2
1 2
3 1
```

The first table gives 6 minus 1, so 5. In the second the two rows have changed places, so the same patch is seen from its other side and the area is minus 5.

## Understand The Problem

- Sign `0` is only for a flat patch, and its log is printed as 0.
- A log of 0 with sign `1` or `-1` means a size of exactly 1.
- The line for "flat" grows with the table: it is a share of its largest number.

> **Note:** ML code needs this number for the bell curve in many dimensions, where only its log is used.

## Coming Up With The Solution

### Example 1: a patch with a swap

Rows 1, 4 and 2, 3. The larger first number is 2, so swap: the sign becomes minus. Take half of 2, 3 off 1, 4: that leaves 0, 2.5. The diagonal is 2 and 2.5, product 5, so the area is minus 5. By hand: 3 minus 8 is minus 5.

**Why this example?** It uses all three facts, and the 2 × 2 formula checks it.

### Brute force

Add up all signed products of one number from each row and column. There are n! of them: for 20 rows that is over 2 billion billion.

### Optimal

Clear the columns one by one with the largest divisor. Taking off a multiple changes nothing, a swap flips the sign. At the end the size is the product of the diagonal, so its log is a sum of logs.

## Writing The Solution

Read the input, call `patch_size`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n^3) and the extra space is O(n^2).

Common mistake: Multiplying the diagonal first and taking the log last. With 200 rows the product passes 1e308 and becomes infinity.

**Keep the sign in one hand and the sum of logs in the other.**
