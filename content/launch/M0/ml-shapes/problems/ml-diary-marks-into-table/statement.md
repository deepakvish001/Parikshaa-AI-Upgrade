Turn one long line of marks into a table of shape `(subjects, children)`: **one row per subject** and **one column per child**.

The line goes **child by child**: all marks of child 0, then all marks of child 1, and so on, with the subjects in the same order for each.

With 2 subjects, `50 60 70 80` means child 0 got 50 and 60, and child 1 got 70 and 80:

| | child 0 | child 1 |
|---|---|---|
| subject 0 | 50 | 70 |
| subject 1 | 60 | 80 |

**Write `diary_to_table(marks, subjects)`.** `marks` is a 1-D array of shape `(n,)` and `subjects` is the number of subjects. The number of children is not given, but `n` is always a multiple of `subjects`.

**Return the table.** The surrounding program reads the cases and prints the results.
