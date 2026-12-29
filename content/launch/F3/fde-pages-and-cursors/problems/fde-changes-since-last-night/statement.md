Fetch every change that the last run has not handled yet, and return the mark for the next run.

Every night a program carries a museum's changes to a state portal. After a day on which many objects were moved with one click, some of them never reached the portal.

**Write `pull_changes(client, mark)`.** `mark` is what the last run left: `{"time": "2026-11-03T18:05:00Z", "nos": ["A-7", "A-9"]}`. Everything **before** `time` is done. Of the changes at **exactly** `time`, only those of the objects in `nos` are done: others can have been saved in that same second, after the last run had looked.

`client.changed(since, skip)` makes one call. It takes all objects whose `updated_at` is `since` or later, sorted by `updated_at` and then by `no`, leaves out the first `skip`, and returns the next few as a list, such as `{"no": "A-7", "updated_at": "2026-11-03T18:05:00Z"}`. The server chooses how many. An empty list means that nothing is left.

- The server refuses a `skip` above `50`. Thousands of objects can have changed, but at most 50 of them share one time.
- Each object is in the list once, with its latest change. An object in `nos` that changed **again** later has its new time there, and is a new change.
- Times always have the form above, so compare them as texts. Nothing changes while you read.

**Return two things, `changed, new_mark`:**

- `changed`: the `no` of every change that is not done yet, in the server's order, each once;
- `new_mark`: `time` is the latest time you know of, and `nos` all objects done at that time. If no change is later than the old `time`, keep the old `time` and the old `nos`, and add the new ones.
