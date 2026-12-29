**Write `send_run(source, portal, mark, limit)`** for one sync run: read the changed lots page by page, send them to the portal, and return the mark for the next run.

In harvest week some lot of the cold storage changes every few seconds, also while the sync reads. Last week one run went on for two hours, and when it was stopped, some lots were missing.

- `source.clock()` is the storage's clock in whole seconds. This call takes no time.
- `source.page(time, lot, limit)` returns at most `limit` rows that come **after** the position `(time, lot)`, sorted by `changed_at`, then by `lot`. Each row has `lot`, `bags` and `changed_at`. Each call takes time and shows the list as it is when the call begins.
- `portal.put(rows)` stores a list of rows.
- `mark` is a list `[time, lot]`, at first `[0, ""]`. It is saved as JSON between the runs.

The list has **one row for each lot**, with its last change. When a lot changes, its row gets a new `changed_at` and moves to the end, also while you are reading. Many lots can have the same `changed_at`, and more can come until that second is over.

A run must keep these promises:

1. Read the clock first; this is `start`. Send the rows whose `changed_at` is **less than** `start`, and no other. A row with `start` or later belongs to the next run. So a run ends, however fast the lots change.
2. No change of a second before `start` is lost: it is sent now, or its lot has changed again and the next run will find it.
3. No row is sent twice with the same `changed_at`, in this run or a later one.
4. Every page takes time. A page with fewer than `limit` rows to send is the last one of the run: ask for no page after it.
