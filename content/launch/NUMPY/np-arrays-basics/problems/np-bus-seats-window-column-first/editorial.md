## Problem

**How do you list a row-by-row seat list column by column?**

```text
Input         Output
1             2 2
4 2           11 13
11 12 13 14   12 14
              11 13 12 14
```

The grid has rows `11 12` and `13 14`, so reading down the columns gives 11 13 and then 12 14.

## Understand The Problem

- The flat list is the grid written row after row.
- `table` must hold one bus column in each of its rows.

> **Note:** two arrays of the same shape need not hold the same numbers in the same places.

## Coming Up With The Solution

### Example 1: nine seats

Take 1 to 6 with `w = 2`. `reshape(-1, 2)` gives rows `1 2`, `3 4`, `5 6`; NumPy works out the 3 from `-1`. `.T` gives rows `1 3 5` and `2 4 6`. `ravel` gives 1 3 5 2 4 6.

**Why this example?** here the shortcut `reshape(2, -1)` gives `1 2 3` and `4 5 6`, which is not a column of the bus.

### Brute force

For each column `c`, take tickets `c`, `c + w`, `c + 2w` and so on. It is O(n) and fine, but it builds every row with a Python loop.

### Optimal

`reshape` gives the same numbers a new shape and never changes their reading order. So `reshape(-1, w)` rebuilds the bus, with `-1` meaning "as many rows as needed". `.T` is the transpose: the item at row `r`, column `c` moves to row `c`, column `r`. `ravel` then reads the turned grid row by row. None of these steps changes `seats`.

## Writing The Solution

Read the input, call `seat_columns`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: using `reshape(w, -1)` in place of the transpose. The printed shape looks right, so the bug is easy to miss.

**Reshape regroups; transpose turns.**
