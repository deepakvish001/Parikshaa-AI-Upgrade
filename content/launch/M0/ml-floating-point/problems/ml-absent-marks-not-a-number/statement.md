Find the average of each column of a marks table, using only its finite values.

**Write `subject_averages(marks)`.** `marks` is a 2-D float array with `n` rows (children) and `d` columns (subjects). Two kinds of cell are not marks and must be skipped:

- `nan`: the child was absent.
- `inf` or `-inf`: a broken cell.

One such cell spoils a plain sum: `80 + nan` is `nan`, and `80 + inf` is `inf`.

**Return** two 1-D arrays of length `d`:

1. the average of each column over its **finite** values;
2. how many finite values the column has.

A mark of 0 is a real mark. A column with no finite value has average `0.0` and count 0. Do not change the input.
