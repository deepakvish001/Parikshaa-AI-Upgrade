The stairs of an old temple in our town have a mural: a **triangle of numbers**. It has `r` rows. Row `1` has one number, row `2` has two, and row `i` has `i` numbers, each a digit from `0` to `9`.

A pilgrim's **path** starts at the single number at the top. From a number in one row, the path steps down to one of its two neighbours in the next row: the **lower-left** or the **lower-right** one. It goes on until it stands on the bottom row. If we number the cells of each row from `0` on the left, the two neighbours below cell `col` are cell `col` and cell `col + 1` of the next row.

```text
    3
   1 4
  5 2 0
```

In this triangle there are 4 paths: `3, 1, 5`, `3, 1, 2`, `3, 4, 2` and `3, 4, 0`. Their sums are 9, 6, 9 and 7.

You get `t` triangles, each with a target `S`. **For each triangle, print how many top-to-bottom paths add up to exactly `S`.** Two paths are different if they pass through a different cell in at least one row, even when their sums are the same. If no path adds up to `S`, print `0`.

Write a recursive function `ways(row, col, need)` that returns how many paths from the cell `(row, col)` down to the bottom row add up to exactly `need`. The answer for a triangle is `ways(0, 0, S)`.

A triangle with `r` rows has `2^(r−1)` paths, at most `131072` here, and the whole input has at most `5` such triangles. Trying every path with this recursion is fast enough.
