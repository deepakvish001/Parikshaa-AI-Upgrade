A marks table has one row for each child and one column for each subject. Two kinds of cell are not real marks:

- `nan` ("not a number"): the child was absent, so there is no mark.
- `inf` or `-inf` ("endless"): a scaling program divided by 0 and broke this cell.

One such cell spoils a whole sum: `80 + nan` is `nan`, and `80 + inf` is `inf`. All the other cells are **finite**, which means ordinary numbers.

**Write `subject_averages(marks)`.** `marks` is a 2-D float array with `n` rows (children) and `d` columns (subjects). Return two 1-D arrays of length `d`:

1. the average of each subject over its finite marks only;
2. how many finite marks that subject has.

A mark of 0 is a real mark and counts. If a subject has no finite mark at all, its average is `0.0` and its count is 0. Do not change the input.

The program around your function reads the cases and prints the results.
