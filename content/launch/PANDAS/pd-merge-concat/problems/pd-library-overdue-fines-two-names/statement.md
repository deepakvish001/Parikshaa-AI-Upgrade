Find the library loans that still have a late fine to pay, from two tables whose column names differ.

- `loans` has `loan`, `book`, `days` (how many days the book was kept) and `fee` (rupees already paid for this loan).
- `rules` has `code` (the book, same values as `book`), `days` (how many days are free) and `fee` (rupees for each extra day). No `code` repeats.

The fine of a loan is (days kept − free days) × rupees per day, and `0` if the book was not kept longer than the free days. The amount **due** is the fine minus what is already paid.

**Write the function `fines_due(loans, rules)`.** **Return a DataFrame** with the columns `loan`, `book`, `due`, only for the loans with `due` greater than `0`. A loan whose book has no rule is left out. Order the rows by `due` from large to small; for equal `due`, by `loan` from small to large.

The program prints the number of rows, then each row as `loan book due`.
