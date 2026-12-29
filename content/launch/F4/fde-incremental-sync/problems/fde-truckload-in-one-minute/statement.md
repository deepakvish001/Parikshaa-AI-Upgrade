**Write `new_changes(source, state)`**: return the lots that changed since the last sync run, each change exactly once, and the new state.

A cold storage writes the time of a change only to the **minute**, so a truck's thirty lots all have `2026-12-29 14:05`. The sync to the mandi portal often runs in the middle of that minute, and some lots never arrive.

The function is called once in every run.

- `source.changed_from(minute)` returns every lot whose last change is **in this minute or later**, in no order. Each row has `lot`, `bags` and `changed_at`. A lot stands there once, with its last change.
- `state` is the new state you returned in the run before, at first `{"at": "", "sent": []}`. An empty text comes before every minute. The state is saved as JSON between the runs.

**Return two things**: the rows to send now, in any order, and the new state:

- `at`: the latest `changed_at` among all rows sent so far, in this run or earlier;
- `sent`: the numbers of all lots sent with **exactly** this `changed_at`, in this run or earlier, and no others. The state must stay small.

No change may be lost, and none sent twice. You can rely on this:

- The storage refuses a second change of the same lot in the same minute.
- It never writes a minute that is already over. So after a run, rows with the minute `at` can still come, but none with an earlier one.
- Minutes are texts of one form, so `<` compares them rightly.
