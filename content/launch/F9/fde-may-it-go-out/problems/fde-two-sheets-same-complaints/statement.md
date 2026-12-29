Compare two result sheets complaint by complaint, and find which ones the new version **mended** and which it **broke**.

A sorter at a food delivery sends each complaint to a queue: `late`, `cold`, `missing` and so on. Shabnam's team gave the same complaints to the old and the new version. Old has 41 right, new has 43, and she asks if two are simply better.

**Write `compare(truth, old, new)`.**

- `truth` is a dict from complaint ID to the right queue.
- `old` and `new` are the two sheets: lists of `{"id": ..., "kind": ...}`, each in its own order.

Rules:

1. `kind` is `null` (`None`) when the sorter gave no queue. That is a **wrong** answer.
2. A sheet may hold a complaint twice. The **later** line counts.
3. Ignore IDs that are not in `truth`.
4. Only a complaint that is in `truth` and in **both** sheets can be compared.

**Return a dict** with:

- `both_right` and `both_wrong`: how many;
- `mended`: the IDs where old is wrong and new is right;
- `broken`: the IDs where old is right and new is wrong;
- `left_out`: how many complaints of `truth` could not be compared.

Sort `mended` and `broken` as text.
