## Problem

**Multiply two matrices of codes with zero points in whole numbers only, give the two correction lists, and bring the sums back to codes.**

```text
Input               Output
1                   4 4
2 2 2 1 -2 10 3 3   0 -12
3 -1                17 6
0 2                 9 11
4 1
-3 5
5 -2
```

The raw 15 in the top left place becomes 19 with the corrections, and 19 times 3/8 with zero point 10 is the code 17.

## Understand The Problem

- `row` needs the row sums of `A`; `col` needs the column sums of `B`, the constant part and the bias.
- The multiplier is a fraction written as a whole number over a power of two.
- Adding half before the floor sends an exact half up, for negative numbers too.

> **Note:** Real chips hold `acc` in 32 bits. The step after it needs 64, and that is where many first versions break.

## Coming Up With The Solution

### Example 1: one tiny place

A = (2, 3), B = (4, 1), za = 1, zb = 2, bias 0. Raw: 8 + 3 = 11. Row part: -2 * 5 = -10. Column part: -1 * 5 + 2 * 1 * 2 = -1. Together 0. Directly: 1 * 2 + 2 * (-1) = 0.

**Why this example?** Both ways are short enough to do by hand, and they meet at the same number.

### Brute force

Subtract both zero points inside three loops. With 1500 by 50 by 1500 codes that is over 100 million steps in Python, far too slow.

### Optimal

Widen both arrays to 64 bits before anything else. One matrix product gives the raw sums. Take the row sums as a column and the column list as a row, so that broadcasting adds each to its own side. Then multiply, add half, shift right, add `zo` and clip at the very end.

## Writing The Solution

Read the input, call `whole_product`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n * k * m) and the extra space is O(n * m).

Common mistake: Letting NumPy multiply the `int8` arrays directly. The answer has the type `int8` too, so large sums wrap round without a word.

**Two short sums repair the whole product.**
