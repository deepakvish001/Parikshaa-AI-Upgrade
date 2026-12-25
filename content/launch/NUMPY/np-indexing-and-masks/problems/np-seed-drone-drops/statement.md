A farm field is split into `h` rows and `w` columns of squares, numbered from `0`. A drone makes `k` drops. Drop `j` aims at row `row[j]` and column `col[j]` and carries `seeds[j]` seeds.

Wind can make the aim fall outside the field. There is a fence, so such seeds land in the **nearest square**: a row below `0` becomes `0`, a row past the last becomes `h - 1`, and columns are treated the same way.

A square is **thin** if it received fewer than `need` seeds.

**Write `sow_report(h, w, row, col, seeds, need)`** that returns two arrays:

1. an `h × w` array with the seeds that landed in every square,
2. an array with two columns, one line `[r, c]` for every thin square, ordered by row and then by column.

`row`, `col` and `seeds` are `int64` arrays. Do not change them.
