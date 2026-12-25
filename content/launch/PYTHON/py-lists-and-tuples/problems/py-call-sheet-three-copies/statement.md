On a film set the **call sheet** is a list of rows, and each row is a list of scene numbers for one actor. The assistant director wants to try changes without always spoiling the real sheet.

**Write the function `make_copy(sheet, kind)`.** It returns:

- `kind == "same"`: the sheet itself under a second name. Every change shows in both.
- `kind == "outer"`: a new list of rows, but the rows are the **same** row lists. Adding or replacing a whole row stays private, a change inside an old row shows in both.
- `kind == "full"`: a new list with new rows. No change shows in the other sheet.

The program around your function is written for you. It prints whether the copy is the same object as the original, how many rows are the same object at the same position, then runs the edits and prints both sheets.
