Read the member rows from a sheet that has title lines above its table, and a total and a signature below it.

A village milk centre sends this sheet to the dairy cooperative every morning:

```
Rampur Milk Centre
Morning, 12 Nov 2026
Member,Name,Litres
104,Asha,6.5
,,
117,Bhola Yadav,4

Total,,10.5
Checked by: Suresh
```

**Write `read_sheet(text)`.**

- Cut each line into cells at its commas, and cut the spaces at both ends of every cell. No cell has a comma inside.
- The header is the first line whose first cell is exactly `Member`. It is not always the third line.
- Below it, skip a line whose cells are **all** empty.
- The first line below the header whose first cell is exactly `Total` ends the table: it and all after it are not rows. Without such a line, read to the end of the file.
- If a row has fewer cells than the header, the missing cells are `""`. No row has more.

**Return a list with one dict for each member row, in the order of the sheet:** from the names in the header to the cells, as strings. A sheet without a header gives an empty list.
