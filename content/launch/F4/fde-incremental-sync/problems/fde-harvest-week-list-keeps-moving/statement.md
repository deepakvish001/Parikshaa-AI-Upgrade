In the potato harvest the cold storage changes some lot every few seconds. The sync to the mandi portal reads the changed lots page by page, and while it reads, lots change. Last week one run did not end for two hours, because new changes came as fast as it could read them. When Deepa stopped it by force, some lots were missing.

**Write `send_run(source, portal, mark, limit)`** for one run. It returns the mark for the next run.

- `source.clock()` is the storage's clock in whole seconds. This call takes no time.
- `source.page(time, lot, limit)` returns at most `limit` rows, in the order of `changed_at`, and of `lot` where the times are equal. It gives the rows that come **after** the position `(time, lot)` in this order. Each row has `lot`, `bags` and `changed_at`. Every call takes time, and it shows the list as it is when the call begins.
- `portal.put(rows)` stores a list of rows.
- `mark` is a list `[time, lot]`; before the first run it is `[0, ""]`. It is saved as JSON between the runs.

The list has **one row for each lot**, with its last change. When a lot changes, its row gets a new `changed_at` and moves to the end of the list, also while you are reading. The clock gives whole seconds, so many lots can have the same `changed_at`, and more of them can come until that second is over.

A run must keep these promises:

1. Read the clock first; this is the `start` of the run. The run sends the rows whose `changed_at` is **less than** `start`, and no other. A row that it meets with `start` or later belongs to the next run. So a run ends, however fast the lots change.
2. After the run, no change of a second before `start` is lost: it is sent now, or its lot has changed again and the next run will find it.
3. No row is sent twice with the same `changed_at`, in this run or in a later one.
