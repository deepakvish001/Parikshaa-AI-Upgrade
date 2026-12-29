**Write `judge_file(rows, findings, limits)`**: look at all findings of a file and say `accept`, `hold` or `reject`.

A school pasted its sheet one column too far to the right. The importer left out 310 rows and loaded 290 that looked fine by chance, with the father's name as the child's. The district wants the **whole file** judged first.

- `rows`: the number of rows in the file.
- `findings`: dicts with `row`, `level` (`error` or `warning`) and `problem`. A row can have several, also the same one twice.
- `limits`: four whole numbers, `few`, `reject`, `same` and `hold`. The last three are percentages.

A row is **bad** when it has at least one `error`. The first rule that is true decides:

1. The file has no rows: `reject`, reason `no rows`.
2. The bad rows are more than `reject` percent of all rows: `reject`, reason `bad rows`.
3. One `problem`, as error **or** warning, is on more than `same` percent of all rows: `hold`, and the reason is `same: ` followed by that problem. If several are, name the one on the most rows; for equal counts, the first in text order.
4. The bad rows are more than `hold` percent of all rows: `hold`, reason `bad rows`.
5. Otherwise `accept`, reason `ok`.

In a tiny file one bad row is already a big percentage. So rules 2 and 4 need **more than** `few` bad rows, and in rule 3 a problem counts only on **more than** `few` rows.

**Return a dict** with `verdict`, `reason`, `bad` (the number of bad rows) and `load` (how many rows go in now: for `accept` the rows that are not bad, otherwise 0).
