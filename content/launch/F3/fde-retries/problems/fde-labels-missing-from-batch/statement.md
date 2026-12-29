Get a label for every parcel through batch calls, and ask again only for the parts that failed.

A pottery shop's batch call answered `200` and the program said "done", but most parts inside the answer had failed: forty parcels, eleven labels.

**Write `get_labels(courier, refs, size, rounds)`.** `refs` lists the parcel references of the shop's sheet; one may stand in it twice, but is wanted once. `courier.labels(group)` sends one call for at most `size` references and returns:

- `{"status": 200, "results": [...]}`, with a dict for each part: `{"ref": "P7", "status": 200, "label": "L-P7"}` or `{"ref": "P8", "status": 503}`. The results come **in any order**, and a part may be **missing**;
- or only `{"status": 503}`: the whole call failed, and every reference of the group has this status.

In each round take all open references in the order of the sheet, cut them into groups of `size` (the last may be shorter) and send the groups in this order. Then a part with

- status `200` is done: keep its label;
- status `0`, `429`, `500`, `502`, `503` or `504`, or missing from the results, stays open for the next round;
- any other status has failed for good. Never ask for it again.

Stop when nothing is open or after `rounds` rounds. Asking twice does no harm: the courier gives the same label.

**Return `{"labels": {ref: label, ...}, "failed": {ref: status, ...}}`**, with every reference in exactly one of the two. One that is still open at the end gets the status of its last try, or `None` if it was missing then.
