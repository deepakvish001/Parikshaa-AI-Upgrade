A school teacher keeps a marks sheet with one row for each student and one column for each subject. The new school software wants **one row for each mark** instead. A blank cell means the student missed that test, so it must give no row.

**Write `long_marks(wide)`.** `wide` is a DataFrame with a column `name` and one column per subject. A blank cell is `NaN`. Return a DataFrame with the columns `name`, `subject` and `marks`, sorted by `name` and then by `subject`, both in alphabetical order.

The subjects are different from sheet to sheet. A mark of `0` is a real mark.
