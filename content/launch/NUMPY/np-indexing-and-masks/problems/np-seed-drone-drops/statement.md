**Write `sow_report(h, w, row, col, seeds, need)`** that returns two arrays:

1. an `h × w` array with the seeds that landed in every square,
2. an array with two columns, one line `[r, c]` for every **thin** square (fewer than `need` seeds), ordered by row and then by column.

A field has `h` rows and `w` columns, numbered from `0`. The drone makes `k` drops; drop `j` aims at row `row[j]`, column `col[j]` with `seeds[j]` seeds. A drop aimed outside lands in the **nearest square**: a row below `0` becomes `0`, a row past the last becomes `h - 1`, and columns are treated the same way.

`row`, `col` and `seeds` are `int64` arrays. Do not change them.
