Decide whether a new version may go out: check its test counts against a list of gates, and say which gates failed.

Last month a food delivery let out a version that "looked fine", and complaints about unsafe food went to the wrong queue. This time Meenal, the head of operations, wrote her gates down **before the test**.

**Write `may_it_go(results, gates)`.** `results` maps each kind to its test counts. `{"of": 40, "old": 36, "new": 37}` means 40 complaints, 36 right by the old version and 37 by the new one. `gates` is a list; a gate looks like this:

`{"kind": "unsafe_food", "floor": 95, "drop": 0}`

`floor` and `drop` are whole numbers; a gate has at least one of them.

- `floor`: the new version must have **at least** `floor` percent right. Do not round: 189 of 200 is 94.5 percent and does not reach 95.
- `drop`: the new version may lie **at most** `drop` percentage points below the old one.

`kind` may also be:

- `"all"`: all complaints of the test together, each counted once.
- `"each"`: every kind in `results` that **no gate names**, one by one in alphabetical order.

**Return `{"go": ..., "failed": [...]}`.** `failed` holds `[kind, reason]` in the order of the gates; for `"each"`, write the real name of the kind. The reasons:

1. `"missing"`: the kind is not in `results` or has 0 complaints. Check nothing else for it. `"all"` is missing when the test holds no complaint at all.
2. Otherwise `"floor"`, `"drop"`, or both as two entries, `"floor"` first.

`go` is `true` only when `failed` is empty.
