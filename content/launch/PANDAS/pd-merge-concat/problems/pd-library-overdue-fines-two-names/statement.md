The library's two files were made by two different people. The loan file calls a book `book`, the rule file calls it `code`. Both files also have columns named `days` and `fee`, but they mean different things:

- `loans` has `loan`, `book`, `days` (how many days the book was kept) and `fee` (rupees already paid for this loan).
- `rules` has `code`, `days` (how many days are free) and `fee` (rupees for each extra day). No `code` repeats.

The fine of a loan is (days kept − free days) × rupees per day, and `0` if the book was not kept longer than the free days. The amount **due** is the fine minus what is already paid.

**Write the function `fines_due(loans, rules)`.** Return a DataFrame with the columns `loan`, `book`, `due`, only for the loans with `due` greater than `0`. A loan whose book has no rule is left out. Order the rows by `due` from large to small; for equal `due`, by `loan` from small to large.

The program prints the number of rows, then each row as `loan book due`.
