At the scales of the cold storage, Imran opens a form when a farmer comes, weighs the bags, and presses Save when he is ready, sometimes half an hour later. The storage's log keeps the minute in which the form was **opened**. So an entry can enter the log long after others with a later time. The sync asked only for entries later than its mark and never saw it. Then the mandi portal showed 80 bags where 30 were left.

**Write `send_with_overlap(log, portal, mark, overlap)`** for one run. Read again a little before the mark, and take out what repeats. Return the new mark. Times are whole minutes since the storage opened its books.

- `log.since(minute)` returns the entries saved so far whose `opened_at` is this minute or later, in the order in which they were saved. Each has `lot`, `rev`, `opened_at` and `bags`. Call it once, with `mark - overlap`. No form stays open longer than `overlap` minutes.
- `rev` counts the saves of one lot: 1, 2, 3, … **The highest `rev` is the truth about a lot.** Two clerks can have a form for one lot open at the same time, so a higher `rev` can have an earlier `opened_at`.
- The log is put together from two computers, and the same entry can stand in it twice.
- `portal.revs(lots)` takes a list of lot numbers and returns a dict with the `rev` that the portal holds for each. A lot it does not know is left out. It is slow, so call it at most once.
- `portal.put(entry)` stores an entry in place of what the portal had for that lot.

For each lot in the window, put only its entry with the highest `rev`, once, and only if the portal does not know the lot or holds a lower `rev`.

The new mark is the latest `opened_at` in what you read, but it never goes back: if that is earlier than `mark`, or nothing came, return `mark`.
