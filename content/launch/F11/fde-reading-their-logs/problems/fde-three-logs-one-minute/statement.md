Merge the logs of three systems into one list in the order of time.

Something went wrong at a stock broker shortly after nine. Three teams each send a log and say: "It was not us." Each system writes time in its own way:

- **gateway**: a JSON object a line, `{"ts": 1791603901250, "msg": "order 8841 accepted"}`. `ts` is **milliseconds** since 1970-01-01 00:00:00 UTC. The text is `msg`.
- **risk**: `10-10-2026 09:15:01,300 WARN margin low for 8841`. This is day-month-year in **Indian time** (UTC + 5 hours 30 minutes), a comma before the milliseconds. Lines that do **not** begin with such a time are a stack trace and belong to the entry above.
- **link**: `2026-10-10T03:45:02Z sent 8841`. This is UTC in whole seconds; the milliseconds are `000`.

In risk and link the text is everything after the time (with its `Z`) and one space.

**Write `one_timeline(logs, start, end)`.** `logs` is a dict with the lists of lines `gateway`, `risk` and `link`. `start` and `end` are Indian times like `"2026-10-10 09:15:00"`.

**Return a list of dicts**, the entries from `start` (included) to `end` (**not** included):

`{"at": "2026-10-10 09:15:01.300", "from": "risk", "text": "WARN margin low for 8841", "more": 2}`

1. `at` is Indian time with three digits of milliseconds.
2. `more` counts the entry's extra lines; `0` for gateway and link.
3. Sort by time. At the same millisecond: gateway, risk, link; within one log, the order of its file. A file may have a line or two out of order.
4. Leave out stack trace lines at the very start of the risk file: their entry is unknown.
