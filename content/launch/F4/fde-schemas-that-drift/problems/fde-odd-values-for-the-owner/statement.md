You told a jewellery maker: "Your workshops' sheets have type errors." The owner asked: "Which ones? Show me." A list of 9,000 bad cells helps nobody. She needs, for each column, how many cells are odd and **a few real examples** that she can read out on the phone.

**Write `odd_values(types, rows)`.** `types` is a dict from column name to the agreed type. `rows` is a list of dicts from column name to a cell, which is text or `null`.

Take each cell without the spaces at its ends. A missing cell, `null` or nothing but spaces is **blank**: it is not odd, and it does not count at all. Every other cell is filled. A filled cell fits when it is:

- `whole`: digits `0` to `9`, with at most one `-` in front.
- `decimal`: a `whole`, or a `whole` followed by `.` and one or more digits.
- `date`: `YYYY-MM-DD` with exactly these ten characters, and a day that exists.
- `yesno`: `yes`, `no`, `y` or `n`, in small or big letters.

Return a list with one entry `[column, filled, odd, examples]` for each column that has at least one odd cell:

- `filled` and `odd` are the numbers of filled and of odd cells.
- `examples` holds the first three **different** odd cells, without the spaces at the ends, in the order of the rows.

The column with the most odd cells comes first. With equal numbers the names go in alphabetical order. Columns that are not in `types` are left out.
