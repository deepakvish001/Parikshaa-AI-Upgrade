Something went wrong at a stock broker shortly after nine. Three teams send you three logs, and each says: "It was not us." To see who was first, you need **one** list in the order of time. But each system writes time in its own way:

- **gateway**: one JSON object a line, `{"ts": 1791603901250, "msg": "order 8841 accepted"}`. `ts` is the number of **milliseconds** since 1970-01-01 00:00:00 UTC. The text is `msg`.
- **risk**: `10-10-2026 09:15:01,300 WARN margin low for 8841`. This is day-month-year in **Indian time** (UTC + 5 hours 30 minutes), with a comma before the milliseconds. The text is everything after the time and one space. When the risk engine crashes, it writes a stack trace: lines that do **not** begin with such a time. They belong to the entry above them.
- **link**: `2026-10-10T03:45:02Z sent 8841`. This is UTC, in whole seconds; take the milliseconds as `000`. The text is everything after the `Z` and one space.

**Write `one_timeline(logs, start, end)`.** `logs` is a dict with the three lists of lines `gateway`, `risk` and `link`. `start` and `end` are Indian times like `"2026-10-10 09:15:00"`.

Return the entries from `start` (included) to `end` (**not** included) as a list of dicts:

`{"at": "2026-10-10 09:15:01.300", "from": "risk", "text": "WARN margin low for 8841", "more": 2}`

- `at` is Indian time with three digits of milliseconds.
- `more` is the number of extra lines that belong to the entry; it is `0` for gateway and link.
- The list is sorted by time. At the same millisecond gateway comes first, then risk, then link; entries of the same log keep the order they have in their file. A file may have a line or two out of order.
- The files were cut out of bigger ones. If the risk file begins with lines of a stack trace, nobody knows their entry: leave these lines out.
