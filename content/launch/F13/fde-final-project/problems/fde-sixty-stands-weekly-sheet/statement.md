Read a weekly sheet, given as text, into clean stand records, and list the bad rows. **Write `read_export(text)`.**

This is **step 1 of 7**. A company rents out bicycles at 60 stands, each with a permit from the city. This sheet is all that Meenal's old program gives, and the later steps use what you read here.

**How the sheet is written**

1. Cells are split by `;`. A cell that starts with `"` ends at the next lone `"`; inside it, `;` and line breaks belong to the cell and `""` means one `"`.
2. In a cell, each run of spaces and line breaks counts as one space, with none at the ends.
3. A title row has a cell `Stand` and a cell `Cycles`, in small or big letters. Rows before the first one are not data. It can come again later.
4. The columns `Stand`, `Place`, `Permit`, `Valid till` and `Cycles` can be in any order, with others among them. A row can end early: its missing cells are empty.
5. Skip empty rows, and rows whose `Stand` cell begins with `total` in small or big letters.

**What a good row holds**

- `stand`: 1 to 3 digits, alone or after `S`, `S-` or `S ` (`s` too). `7`, `s 07` and `S-007` are all `"S-007"`.
- `permit`: `CP` in small or big letters, then perhaps `-` or a space, then 3 digits: `"CP-114"`. An empty cell or `-` means no permit: then `permit` and `valid_till` are both `None`, whatever `Valid till` says.
- `valid_till`: with a permit, a real day written day, month, year, with `/` or `-` between: `31/03/2027` or `31-3-2027` is `"2027-03-31"`. The year has 4 digits.
- `cycles`: 1 to 3 digits, as a number.

**Return** `{"stands": ..., "bad": ...}`

- `stands` goes from the stand to `{"place", "permit", "valid_till", "cycles"}`. When a stand has several good rows, the lowest one counts.
- `bad` has `{"row", "stand", "why"}` for every data row that is not good: its number in the sheet, its stand (`None` if unreadable), and the list of what is wrong, from `"stand"`, `"permit"`, `"valid_till"`, `"cycles"`.
- Rows are counted from 1, title rows and empty rows too. A line break in a cell starts no new row.
