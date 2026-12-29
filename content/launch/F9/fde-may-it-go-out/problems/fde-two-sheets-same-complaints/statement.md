Shabnam runs the complaint desk of a food delivery in Nagpur. A sorter reads each complaint and sends it to a queue: `late`, `cold`, `missing` and so on. Version 2 is ready. Her team gave the same complaints to both versions and sent you two result sheets. "Old has 41 right, new has 43," she writes. "So two are better?" You want to tell her which complaints were **mended** and which were **broken**.

**Write `compare(truth, old, new)`.**

- `truth` is a dict: complaint ID to the right queue, as her people agreed.
- `old` and `new` are the two sheets: lists of `{"id": ..., "kind": ...}`, each in its own order. `kind` is `null` (`None`) when the sorter gave no queue. That is a **wrong** answer.
- A sorter that was started again wrote some complaints twice. The **later** line counts.
- A sheet may hold test IDs that are not in `truth`. Ignore them.

Only a complaint that is in `truth` and in **both** sheets can be compared. Return a dict with:

- `both_right` and `both_wrong`: how many;
- `mended`: IDs where old is wrong and new is right; `broken`: IDs where old is right and new is wrong; both sorted as text;
- `left_out`: how many complaints of `truth` could not be compared.
