Members of the dairy cooperative call a helpline, and an operator types what they say. The register comes as a CSV file, and the notes have everything in them: commas, quotes, even line breaks. The first loader cut the file at line ends, and half of the notes became members. When a row is wrong, the operator opens the file in an editor, so she needs the **line number** there.

```
no,note,state
41,"ice late, milk warm
called twice",open
42,"she said ""sour""",closed
```

**Write `read_register(text)`.** Return `(records, open_line)`. A record is a pair `(line, cells)`: the number of the line on which it begins, the first line of the file being 1, and the list of its cells.

- Commas separate the cells, a line end ends the record. A line end is `\n` or `\r\n`.
- If the **very first** character of a cell is `"`, the cell is quoted. It goes on to its closing `"`. Inside it commas and line ends belong to the cell, and `""` stands for one `"`. After the closing `"` comes a comma, a line end or the end of the file.
- A `"` at any other place is an ordinary character, as in `6" pipe`.
- Change nothing in a cell: keep its spaces, and keep its line ends as they came.
- A line with nothing on it, outside a quoted cell, is no record. The last record may end without a line end.
- Sometimes an operator forgets the closing `"`, and the cell swallows the rest of the file. That record is **not** in `records`. `open_line` is then the number of the line on which that opening `"` stands. Otherwise `open_line` is `None`.
