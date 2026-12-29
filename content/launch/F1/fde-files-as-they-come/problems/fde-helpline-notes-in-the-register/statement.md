Parse a CSV file whose cells can hold commas, quotes and line breaks, and give the line on which each record begins.

A dairy cooperative's helpline writes its notes into this register. To repair a wrong row in an editor, the operator needs its **line number**.

```
no,note,state
41,"ice late, milk warm
called twice",open
42,"she said ""sour""",closed
```

**Write `read_register(text)`.**

- Commas separate the cells. A line end, `\n` or `\r\n`, ends the record.
- If the **very first** character of a cell is `"`, the cell is quoted and goes on to its closing `"`. Inside it, commas and line ends belong to the cell, and `""` stands for one `"`. After the closing `"` comes a comma, a line end or the end of the file.
- A `"` at any other place is an ordinary character, as in `6" pipe`.
- Keep the spaces and line ends in a cell as they came.
- An empty line outside a quoted cell is no record. The last record may end without a line end.

**Return `(records, open_line)`:**

- `records`: pairs `(line, cells)`, the number of the line on which the record begins and the list of its cells. The first line is number 1, blank lines count too.
- `open_line`: `None`. But if a closing `"` is missing, the cell swallows the rest of the file: then that record is **not** in `records`, and `open_line` is the line of that opening `"`.
