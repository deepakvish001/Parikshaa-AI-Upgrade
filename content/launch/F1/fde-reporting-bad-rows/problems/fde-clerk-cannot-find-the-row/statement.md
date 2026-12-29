Your program told a school's clerk: "record 3, column `age`, is wrong". He opened the sheet, looked at line 3 and found nothing wrong there. Your program counts records from 0 and skips empty lines. The clerk sees the row numbers at the left of the sheet and the letters at the top.

**Write `cell_names(rows, first_row, first_col, faults)`.**

- `rows` is the part of the sheet that the reader gave you, line by line, **with** its empty lines. Each line is a list of cells: a text or `None`. Lines may have different lengths.
- `first_row` is the sheet's row number of `rows[0]`. `first_col` is the column number of the first cell in each line: 1 is `A`, 2 is `B`.
- A line is empty when each of its cells is `None` or holds nothing but spaces. A line with no cells is empty too.
- The first line that is not empty is the header. The lines after it that are not empty are the records, numbered from 0.
- `faults` is a list of pairs `[record, heading]`. `heading` is written exactly as in the header, or it is `None` when the fault is about the whole row.

Return a list with one text for each fault, in the same order: the cell's name, such as `C14`, or for a whole row the row number twice, such as `14:14`.

After column `Z` come `AA`, `AB`, …, `AZ`, `BA` and so on.
