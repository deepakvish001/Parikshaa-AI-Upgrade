## Problem

**Repair the function that brings a wide gradient back to the shape of the array it belongs to.**

```text
Input         Output
1             2 2 1 7.00000000 9.00000000
2 2 1         1 3 1.00000000 6.00000000 4.00000000
1 2           0 7.00000000
1 3
1 2 3
0
5
1 0 2 0 3 1
```

`a` has one entry for each row, so its slopes are the row totals of `G * b`: 7 and 9.

## Understand The Problem

- One small entry may feed many entries of `y`, and the loss feels all of them.
- The gradient always has the shape of its own array.
- Shapes meet at their right ends, so missing axes are on the left.

> **Note:** A right shape and a right total are weak proofs. Nudging a single entry is a strong one.

## Coming Up With The Solution

### Example 1: a table of 2 rows and 2 columns

The wide array is 1, 2 over 5, 6 and the shape is (2, 1). The rows add up to 3 and 11. The found program cuts the memory into (1, 2) and (5, 6), stands both upright and adds them: 1 + 5 = 6 and 2 + 6 = 8. These are the totals of the columns.

**Why this example?** Rows and columns have different totals, so the mix-up is plain.

### Brute force

Visit each entry of `y`, find the entry of `a`, `b` and `c` it used, and add its share there. It follows the formula directly, but it is a slow Python loop.

### Optimal

The found reshape works only when all stretched axes lie on the left, because then the memory really holds whole copies one after another. In general list the stretched axes: the missing ones, and those of size 1. Sum along them with the axes kept. What remains has the small shape with some 1s in front, and a last reshape drops these without moving any number.

## Writing The Solution

Read the input, call `fit_back`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(size of y) and the extra space is O(size of y).

Common mistake: Taking the mean along the stretched axes. The slope then shrinks with the number of copies.

**Copying forward means adding backward, along the very same axes.**
