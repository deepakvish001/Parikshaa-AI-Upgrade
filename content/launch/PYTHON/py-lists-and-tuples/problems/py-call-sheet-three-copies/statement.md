Copy a film set **call sheet** (a list of rows, each a list of scene numbers) in three ways.

**Write the function `make_copy(sheet, kind)`.** It returns:

- `kind == "same"`: the sheet itself under a second name. Every change shows in both.
- `kind == "outer"`: a new list of rows, but the rows are the **same** row lists. Adding or replacing a whole row stays private, a change inside an old row shows in both.
- `kind == "full"`: a new list with new rows. No change shows in the other sheet.

The program around your function prints whether the copy is the same object as the original, how many rows are the same object at the same position, then runs the edits and prints both sheets.
