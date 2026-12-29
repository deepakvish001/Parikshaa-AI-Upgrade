Meenal is head of operations at a food delivery in Indore. Last month a version "looked fine" and went out on a Friday; on Saturday complaints about unsafe food lay in the wrong queue. This time she wrote down **before the test** what version 2 must reach. The test is over and she wants a clear yes or no, with reasons.

**Write `may_it_go(results, gates)`.** `results` is a dict from kind to the counts of the test: `{"of": 40, "old": 36, "new": 37}`, that is 40 complaints, 36 right by the old version and 37 by the new one. `gates` is Meenal's list, in her order. A gate looks like this:

`{"kind": "unsafe_food", "floor": 95, "drop": 0}`

- `floor` and `drop` are whole numbers; a gate has at least one of them.
- `floor`: the new version must have **at least** `floor` percent right. Exact, not rounded: 189 of 200 is 94.5 percent and does not reach 95.
- `drop`: the new version may lie **at most** `drop` percentage points below the old one.

The name in `kind` may also be one of these two:

- `"all"`: all complaints of the test together, each counted once.
- `"each"`: every kind in `results` that **no gate names**, one after the other in alphabetical order.

Return `{"go": ..., "failed": [...]}`. `failed` holds `[kind, reason]` in the order of the gates; for `"each"` the real name of the kind stands there. The reason is `"missing"` when the kind is not in `results` or has 0 complaints (then nothing else is checked for it), else `"floor"`, `"drop"`, or both as two entries, `"floor"` first. For `"all"` it is `"missing"` when the test holds no complaint at all. `go` is `true` only when `failed` is empty.
