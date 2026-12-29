A pottery shop prints its labels in groups: one call to the courier asks for many. This morning the call answered `200`, the program said "done", and forty parcels stood on the table with eleven labels. Inside the good answer most of the parts had failed. Pressing the button again asked for all forty once more.

**Write `get_labels(courier, refs, size, rounds)`.** `refs` is the list of parcel references from the shop's sheet; a reference may stand in it twice, but is wanted once. `courier.labels(group)` sends one call for a list of at most `size` references and returns:

- `{"status": 200, "results": [...]}`, with one dict for each part: `{"ref": "P7", "status": 200, "label": "L-P7"}` or `{"ref": "P8", "status": 503}`. The results come **in any order**, and a part may be **missing** from them.
- or only `{"status": 503}`: then the whole call failed, and every reference of the group has this status.

Work in rounds. In a round take all references that are still open, in the order of the sheet, cut them into groups of `size` (the last one may be shorter) and send the groups in this order. After it:

- a part with status `200` is done: keep its label;
- a part with `0`, `429`, `500`, `502`, `503` or `504`, or a part missing from the results, stays open for the next round;
- a part with any other status has failed for good. Never ask for it again.

Stop when nothing is open or after `rounds` rounds. Return `{"labels": {ref: label, ...}, "failed": {ref: status, ...}}`. Every reference is in exactly one of the two. For one that is still open at the end give the status of its last try, or `None` if it was missing then.

Asking twice for a label does no harm: the courier gives the same label for the same reference.
