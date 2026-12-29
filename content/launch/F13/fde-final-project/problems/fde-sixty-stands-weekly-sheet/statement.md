A company rents out bicycles at 60 stands in the city, and every stand needs a permit from the city. Meenal's office keeps the stands in an old program. All that comes out of it is a weekly sheet, as text. This is **step 1 of 7**: the later steps use what you read here.

**Write `read_export(text)`.** How the sheet is written:

- Cells are split by `;`. A cell that starts with `"` ends at the next lone `"`; inside it, `;` and line breaks belong to the cell and `""` means one `"`. In every cell, each run of spaces and line breaks counts as one space, and there is none at its ends.
- A title row is a row with a cell `Stand` and a cell `Cycles`, in small or big letters. Rows before the first one are not data. It can come again further down.
- The columns `Stand`, `Place`, `Permit`, `Valid till` and `Cycles` can be in any order, with others among them. A row can end early: its missing cells are empty.
- Skip empty rows, and rows whose `Stand` cell begins with `total` in small or big letters.

What a good row holds:

- `stand`: 1 to 3 digits, alone or after `S`, `S-` or `S ` (`s` too). `7`, `s 07` and `S-007` are all `"S-007"`.
- `permit`: `CP` in small or big letters, then perhaps `-` or a space, then 3 digits: `"CP-114"`. An empty cell or `-` means no permit: then `permit` and `valid_till` are both `None`, whatever `Valid till` says.
- `valid_till`: with a permit, a real day written day, month, year, with `/` or `-` between: `31/03/2027` or `31-3-2027` is `"2027-03-31"`. The year has 4 digits.
- `cycles`: 1 to 3 digits, as a number.

Return `{"stands": ..., "bad": ...}`. `stands` goes from the stand to `{"place", "permit", "valid_till", "cycles"}`; when a stand has several good rows, the lowest one counts. `bad` has `{"row", "stand", "why"}` for every row that is not good: its number in the sheet, its stand (`None` if unreadable), and the list of what is wrong, from `"stand"`, `"permit"`, `"valid_till"`, `"cycles"`. Rows are counted from 1, with title rows and empty rows; a cell with a line break does not start a new row.
