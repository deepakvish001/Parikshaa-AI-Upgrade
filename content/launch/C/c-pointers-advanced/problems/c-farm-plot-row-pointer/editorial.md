## Problem

**How can functions change a two-dimensional array and keep its totals right without counting everything again?**

```text
Input       Output
2           3
1 0 2 0 0   3
0 3 0 0 0   6
3           6
2 1
3 2
4
```

The first count gives row totals 3 and 3, column totals 1, 3, 2, 0, 0 and plot total 6.

## Understand The Problem

- `int (*plot)[5]` is a pointer to a row of 5 numbers, so `plot + 1` is the next row.
- The number of rows is not part of the type and must be passed.

> **Note:** `int **plot` is a different type: a 2-D array has no table of row pointers in memory.

## Coming Up With The Solution

### Example 1: one bed changes

A bed with 2 saplings gets 7. The difference is 5. Its row total, its column total and the plot total all grow by 5, and every other total stays the same. Three additions are enough, whether the plot has 10 rows or 20000.

**Why this example?** it shows that one change touches only three totals.

### Brute force

Set the bed and call `first_count` again after zeroing the totals. Each change then visits `rows * 5` beds, which is 100000 beds for the largest plot and 3000000000 in all.

### Optimal

The function receives the address of the first row and the compiler knows each row is 5 integers long, so `plot[r][c]` finds the bed. In `replant`, take `diff = v - plot[r][c]` before writing, then store `v` and add `diff` to `row_total[r]`, `col_total[c]` and `*all`. The total work is one count and then a constant amount for each change.

## Writing The Solution

Read the input, call `replant`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(rows + q) and the extra space is O(rows).

Common mistake: writing the new value first and then subtracting `plot[r][c]`, which gives a difference of 0. Another one is declaring the parameter as `int **`.

**Put the column count in the pointer's type, and update totals by the difference.**
