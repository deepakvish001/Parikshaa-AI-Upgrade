When a truck comes to the cold storage, the gate clerk Lakshmi enters all its lots at one go, and the storage writes the time only to the **minute**: thirty lots with `2026-12-29 14:05`. The sync to the mandi portal runs whenever it likes, often in the middle of that minute. The traders say that some lots of a truck are there and others never come.

**Write `new_changes(source, state)`.** It is called once in every run.

- `source.changed_from(minute)` returns every lot whose last change is **in this minute or later**, in no order. Each row has `lot`, `bags` and `changed_at`. A lot stands there once, with its last change.
- `state` is what your function returned as its new state in the run before. At first it is `{"at": "", "sent": []}`; an empty text comes before every minute.

Return two things: the rows to send now, in any order, and the new state. In the state

- `at` is the latest `changed_at` among all rows sent so far, in this run or earlier;
- `sent` holds the numbers of all lots that were sent with **exactly** this `changed_at`, in this run or earlier. It holds no others: the state must stay small.

Each change must be sent once: none may be lost, none sent twice. You can rely on this: the storage refuses a second change of the same lot in the same minute, and it never writes a minute that is already over. So after a run, rows with the minute `at` can still come, but none with an earlier one.

The state is saved as JSON between the runs. Minutes are texts of one form, so `<` compares them rightly.
