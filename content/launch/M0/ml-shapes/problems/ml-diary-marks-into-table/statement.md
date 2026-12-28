A teacher writes marks in a diary as one long line. She goes **child by child**: first all the marks of child 0, then all the marks of child 1, and so on. For every child she writes the subjects in the same order.

The office wants a table with **one row for each subject** and **one column for each child**. Its shape is `(subjects, children)`.

For example, with 2 subjects the diary line `50 60 70 80` means: child 0 got 50 and 60, child 1 got 70 and 80. The table is

| | child 0 | child 1 |
|---|---|---|
| subject 0 | 50 | 70 |
| subject 1 | 60 | 80 |

**Write `diary_to_table(marks, subjects)`.** `marks` is a 1-D array (one line of numbers, shape `(n,)`), and `subjects` is the number of subjects. The number of children is not given, but `n` is always a multiple of `subjects`. Return the table.

The program around your function reads the cases and prints the results.
