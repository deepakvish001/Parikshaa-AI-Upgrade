## Problem

**Find the best weights, the new part of each column and the length of the miss, without losing digits when columns are close.**

```text
Input    Output
1        1.000000 2.000000
3 2      5.000000 2.236068
3 1 13   11.180340
4 3 4
0 2 9
```

The first column (3, 4, 0) has length 5 and the second keeps a fresh part of length 2.236068. The weights 1 and 2 leave a miss of 11.180340.

## Understand The Problem

- A mirror keeps lengths, so it keeps the best weights when `A` and `y` go through it together.
- The mirror for column `j` works on the rows from `j` down only.
- A number on the diagonal may be negative; its size is the fresh length.

> **Note:** Floating numbers carry about 16 digits. If two columns differ in the 6th digit, about 10 digits of the answer are safe. Squaring the table first loses another 6.

## Coming Up With The Solution

### Example 1: one column, two samples

One column (3, 4), y is (10, 5). The mirror sends the column to (-5, 0) and y to (-10, 5). The weight is -10 / -5 = 2 and the miss is 5. Check: (10, 5) - 2 · (3, 4) = (4, -3), which has length 5.

**Why this example?** The weight and the miss come out of one move, and the check needs no trick.

### Brute force

The same school steps with exact fractions lose nothing, but the fractions grow and 12000 rows take far too long.

### Optimal

Put y beside the table. For each column build the mirror that clears it below the diagonal and send all later columns and y through it. Then solve the triangle from the bottom. The numbers of y below row `n` cannot be reached by any weight: their length is the miss.

## Writing The Solution

Read the input, call `best_mix`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m · n^2) and the extra space is O(m · n).

Common mistake: Choosing the near side for the mirror. For a column that already lies on its axis the arrow of the mirror is then a difference of two equal numbers.

**Do not square a table whose columns nearly agree; turn it.**
