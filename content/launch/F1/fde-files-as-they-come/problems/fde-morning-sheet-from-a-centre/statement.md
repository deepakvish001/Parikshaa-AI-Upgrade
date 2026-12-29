Every morning a village milk centre sends its collection sheet to the dairy cooperative. It was made for people, not for programs: there are title lines above the table, empty rows inside it, and a total and a signature below it.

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

**Write `read_sheet(text)`.** Return one dict for each member row, in the order of the sheet. The keys are the names in the header row, the values are the cells as strings.

- A line is cut into cells at its commas. Cut the spaces at both ends of every cell. No cell has a comma inside.
- The header is the first line whose first cell is exactly `Member`. Mostly it is the third line, but some centres write more lines above it, or fewer.
- Below the header, a line whose cells are **all** empty is skipped.
- The first line below the header whose first cell is exactly `Total` ends the table. Nothing from that line on is a row. If there is no such line, the table goes on to the end of the file.
- If a row has fewer cells than the header, the cells that are not there are `""`. No row has more.

A sheet without a header gives an empty list.
