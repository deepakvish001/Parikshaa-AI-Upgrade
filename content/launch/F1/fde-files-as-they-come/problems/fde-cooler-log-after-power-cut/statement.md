Read every whole record from a log of JSON objects, and list the damaged lines.

A milk cooler writes one JSON object on each line. When the power goes, a line stops in the middle, and the next object is written right behind the piece. The dairy cooperative pays for the milk by this log.

```
{"id": 71, "litres": 640, "temp": {"top": 4, "low": 3}}
{"id": 72, "lit{"id": 73, "litres": 655}
{"id": 74, "litres": 660}{"id": 75, "litres": 662}
{"id": 76, "temp": {"top": 5}, "li
```

**Write `read_log(text)`.** Read every line from left to right:

1. Where a **whole** JSON object begins, take it in one piece, with everything inside it, and go on behind its end.
2. It is a record if it has the key `id`. A whole object without `id` is no record.
3. If no whole object begins at a character, leave that character out and go on with the next one.

A line is **damaged** if anything on it, apart from spaces, is not part of a record. Two whole records on one line are not damage. A blank line is not damaged, but it counts as a line.

**Return `(records, damaged)`:** the records as dicts in the order of the log, repeated ones too, and the numbers of the damaged lines, counted from 1.

Above, the records are 71, 73, 74 and 75, and the lines 2 and 4 are damaged.
