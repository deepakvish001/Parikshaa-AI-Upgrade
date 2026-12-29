For each column of a sheet, count the cells that do not fit its type and give a few examples.

A jewellery maker's workshops send sheets with type errors. The owner wants **a few real examples** to read out on the phone, not a list of 9,000 cells.

**Write `odd_values(types, rows)`.** `types` is a dict from column to its agreed type. `rows` is a list of dicts from column to a cell, text or `null`.

Read cells without the spaces at their ends. A missing cell, `null` or only spaces is **blank** and is not counted at all. Every other cell is filled, and it is **odd** if it does not fit its type:

- `whole`: digits `0` to `9`, with at most one `-` in front.
- `decimal`: a `whole`, or a `whole`, a `.` and one or more digits.
- `date`: exactly the ten characters `YYYY-MM-DD`, and a day that exists.
- `yesno`: `yes`, `no`, `y` or `n`, in small or big letters.

**Return a list** of `[column, filled, odd, examples]`, one for each column with at least one odd cell:

- `filled` and `odd`: how many cells are filled, and how many odd;
- `examples`: the first three **different** odd cells, in the order of the rows.

Most odd cells first, then column names in alphabetical order. Leave out columns that are not in `types`.
