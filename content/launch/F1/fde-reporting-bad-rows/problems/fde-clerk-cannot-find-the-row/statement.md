**Write `cell_names(rows, first_row, first_col, faults)`**: turn each fault of a sheet into the cell name that a clerk can find.

Your program told a clerk: "record 3, column `age`, is wrong". He looked at line 3 and found nothing: the program counts from 0 and skips empty lines.

- `rows`: the part of the sheet that was read, line by line, **with** its empty lines. A line is a list of cells, each a text or `None`. Lines may have different lengths.
- `first_row`: the sheet's row number of `rows[0]`.
- `first_col`: the column number of the first cell in each line. 1 is `A`, 2 is `B`; after `Z` come `AA`, `AB`, …, `AZ`, `BA` and so on.
- `faults`: a list of pairs `[record, heading]`. `heading` is written exactly as in the header, or is `None` when the fault is about the whole row.

A line is empty when every cell is `None` or only spaces, or when it has no cells. The first line that is not empty is the header. The later lines that are not empty are the records, numbered from 0.

**Return a list with one text for each fault**, in the same order: the cell's name, such as `C14`, or for a whole row the row number twice, such as `14:14`.
