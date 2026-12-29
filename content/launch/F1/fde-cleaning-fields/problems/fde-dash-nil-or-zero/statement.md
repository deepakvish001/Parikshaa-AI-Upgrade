Clean one register row: turn missing values into `None`, but keep the marks that are real answers.

A chain of medicine shops is copying its paper registers into one system. For "I do not know" people wrote a dash, `NA`, `nil` or a zero. The first import emptied them all, even the answer of patients with **no allergies**.

**Write `clean_row(row, kinds)`.** `kinds` gives each column's kind: `text`, `count`, `amount` or `answer`. Capital letters and spaces at the two ends never matter for these marks:

1. Missing in every column: `null`, empty text, `-`, `--`, `na`, `n/a`, the text `null`, and a column that the row does not have.
2. `nil` and `none`: in an `answer` column put the text `none`, in a `count` column the number `0`. In `text` and `amount` columns they are missing.
3. Zero (the number `0`, or the text `0`, `0.0` or `0.00`) is missing in an `amount` column. In the other kinds it is a value like any other.
4. Every other value stays. Text loses the spaces at its two ends.

**Return a dict with exactly the columns of `kinds`.** A missing value is `None`.
