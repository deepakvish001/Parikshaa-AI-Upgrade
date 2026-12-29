A triangle of digits (`0` to `9`) has `r` rows; row `i` has `i` numbers. A **path** starts at the top and at each step goes to the **lower-left** or **lower-right** neighbour, until the bottom row. With cells numbered from `0` in each row, the neighbours below cell `col` are cells `col` and `col + 1`.

```text
    3
   1 4
  5 2 0
```

Here the 4 paths are `3, 1, 5`, `3, 1, 2`, `3, 4, 2`, `3, 4, 0`, with sums 9, 6, 9 and 7.

**For each of `t` triangles with target `S`, print how many top-to-bottom paths add up to exactly `S`** (`0` if none). Paths are different if they pass through a different cell in any row, even with equal sums.

Write a recursive function `ways(row, col, need)` that returns how many paths from cell `(row, col)` down add up to exactly `need`. The answer is `ways(0, 0, S)`. A triangle has at most `131072` paths (`2^(r−1)`), with at most `5` such triangles, so trying every path is fast enough.
