Every village centre has a cooler for its milk, and the cooler writes a log: one JSON object on each line. When the power goes, a line stops in the middle. When it comes back, the next object is written right behind the piece, without a new line. The dairy cooperative pays for the milk by this log, so no whole record may be lost.

```
{"id": 71, "litres": 640, "temp": {"top": 4, "low": 3}}
{"id": 72, "lit{"id": 73, "litres": 655}
{"id": 74, "litres": 660}{"id": 75, "litres": 662}
{"id": 76, "temp": {"top": 5}, "li
```

**Write `read_log(text)`.** Return `(records, damaged)`: the records as dicts, in the order of the log, and the numbers of the damaged lines, the first line of the file being 1.

Read every line from left to right:

- Where a **whole** JSON object begins, take it in one piece, with everything inside it, and go on behind its end.
- It is a record if it has the key `id`. A whole object without `id` is no record: it is the inside of a record that was cut, or something else.
- If no whole object begins at a character, leave that character out and go on with the next one.

A line is **damaged** if anything on it is not part of a record, apart from spaces. Two whole records on one line are not damage. A blank line is not damaged, but it counts as a line. If the same record comes twice, return it twice.

In the log above the records are 71, 73, 74 and 75, and the lines 2 and 4 are damaged.
