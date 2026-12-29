Turn a marks sheet with one column per subject into a table with **one row for each mark**. A blank cell means a missed test and gives no row.

**Write `long_marks(wide)`.** `wide` is a DataFrame with a column `name` and one column per subject. A blank cell is `NaN`.

**Return a DataFrame** with the columns `name`, `subject` and `marks`, sorted by `name` and then by `subject`, both in alphabetical order.

The subjects are different from sheet to sheet. A mark of `0` is a real mark.
