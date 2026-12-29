A school pasted its sheet one column too far to the right. The importer left out the 310 rows it could not read and loaded the 290 that looked fine by chance. For a week those 290 children had their father's name as their own. The district now wants the program to look at the **whole file** first and say `accept`, `hold` or `reject`.

**Write `judge_file(rows, findings, limits)`.** `rows` is the number of rows in the file. `findings` is a list of dicts with `row`, `level` (`error` or `warning`) and `problem`. A row can have several findings, also the same one twice. `limits` has four whole numbers: `few`, `reject`, `same` and `hold`. The last three are percentages.

A row is **bad** when it has at least one `error`. Go through these rules from the top; the first one that is true decides:

1. The file has no rows: `reject`, reason `no rows`.
2. The bad rows are more than `reject` percent of all rows: `reject`, reason `bad rows`.
3. One `problem`, as an error **or** a warning, stands on more than `same` percent of all rows: `hold`, and the reason is `same: ` with that problem behind it. If several do, name the one on the most rows, and among equals the first in the order of the texts.
4. The bad rows are more than `hold` percent of all rows: `hold`, reason `bad rows`.
5. Otherwise `accept`, reason `ok`.

A school in a small village may send 8 children, and one bad row there is already 12.5 percent. So rules 2 and 4 look only at files with **more than** `few` bad rows, and in rule 3 a problem counts only when it is on **more than** `few` rows.

Return a dict with `verdict`, `reason`, `bad` (the number of bad rows) and `load`: how many rows go in now. For `accept` these are the rows that are not bad, for the other two it is 0.
