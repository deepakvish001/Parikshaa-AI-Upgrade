## Problem

**How far is every mark below the best mark of the same student?**

```text
Input   Output
1       50 0
2 2     0 50
40 90
90 40
```

The best mark in both rows is 90, so the gaps are 50 and 0, in the order the marks came.

## Understand The Problem

- Each row is one student and each column is one test.
- The answer has the same shape as the table, and every row holds at least one zero.

> **Note:** "best" means best of that row only; a strong classmate changes nothing.

## Coming Up With The Solution

### Example 1: two short rows

Take rows `[2, 7]` and `[5, 1]`. The row maxima are 7 and 5. Kept as a column they look like `[[7], [5]]`. Subtracting the table stretches the 7 across the first row and the 5 across the second, which gives `[5, 0]` and `[0, 4]`.

**Why this example?** the two rows have different bests, so one number for the whole table would be wrong here.

### Brute force

Loop over the students, find the largest mark of the row with another loop, then subtract mark by mark. It is correct, but it is a double loop written in Python, which is slow for large tables and long to read.

### Optimal

`marks.max(axis=1)` gives one maximum per row, with shape `(s,)`. That shape lines up with the columns when you subtract, not with the rows. Adding `keepdims=True` gives shape `(s, 1)`, a column, and broadcasting then repeats each value along its own row. One line does the whole table.

## Writing The Solution

Read the input, call `gap_to_best`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(s * k) and the extra space is O(s * k).

Common mistake: dropping `keepdims`. With a square table it runs without any error and quietly gives wrong numbers, and with other shapes it fails.

**Name the axis you collapse, and keep its dimension when you want to broadcast back.**
