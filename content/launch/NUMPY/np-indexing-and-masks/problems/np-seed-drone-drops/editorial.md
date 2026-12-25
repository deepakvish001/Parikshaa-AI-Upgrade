## Problem

**How do you total the seeds in every square and list the squares that got too few?**

```text
Input     Output
1         0 7
2 2 2 5   0 3
0 1       3
1 1       0 0
7 3       1 0
          1 1
```

The two drops fill column 1 with 7 and 3 seeds; only the square with 7 reaches `need`, so the other three are thin.

## Understand The Problem

- Each coordinate is limited on its own, with its own size.
- Several drops, even with different aims, can end in the same square.
- A square with exactly `need` seeds is not thin.

> **Note:** negative numbers are legal NumPy indexes and count from the end.

## Coming Up With The Solution

### Example 1: a drop against the fence

In a field of 2 rows and 3 columns, drops aim at (-1, 4) with 5 seeds and at (0, 2) with 1 seed. Clipping turns (-1, 4) into (0, 2), so that square holds 6. With `need = 2` the other five squares are thin.

**Why this example?** two different aims meet in one square, and one aim is negative.

### Brute force

For each drop fix the row and the column with `if`, add to a list of lists, then check every square. Correct, but everything runs in Python.

### Optimal

`np.clip(row, 0, h - 1)` and `np.clip(col, 0, w - 1)` return new arrays with every aim inside the field. Without this a negative aim raises no error: it silently counts from the other side. Then `np.add.at(grid, (r, c), seeds)` adds each drop, also when a pair repeats. Finally `np.nonzero(grid < need)` returns the row numbers and column numbers of the thin squares in row order; stacking them side by side gives the two-column array.

## Writing The Solution

Read the input, call `sow_report`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(h * w + k) and the extra space is O(h * w + k).

Common mistake: `grid[r, c] += seeds`, which keeps only one drop for a repeated square.

**Clip the positions first, then accumulate with `np.add.at`.**
