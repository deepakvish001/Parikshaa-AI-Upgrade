**Write `send_with_overlap(log, portal, mark, overlap)`** for one sync run: read the log again from a little before the mark, send what is new, and return the new mark.

A cold storage sends its lots to a mandi portal. Its log keeps the minute a form was **opened**, but the entry is saved later, sometimes half an hour. The old sync asked only for entries after its mark and missed those: the portal showed 80 bags where 30 were left.

Times are whole minutes.

- `log.since(minute)` returns the entries saved so far whose `opened_at` is this minute or later, in the order they were saved. Each has `lot`, `rev`, `opened_at` and `bags`. Call it once, with `mark - overlap`. No form stays open longer than `overlap` minutes.
- `rev` counts the saves of one lot: 1, 2, 3, … **The highest `rev` is the truth about a lot.** A higher `rev` can have an earlier `opened_at`.
- The same entry can stand in the log twice.
- `portal.revs(lots)` takes a list of lot numbers and returns a dict with the `rev` the portal holds for each; a lot it does not know is left out. Call it at most once.
- `portal.put(entry)` stores an entry in place of what the portal had for that lot.

For each lot you read, put only the entry with the highest `rev`, once, and only if the portal does not know the lot or holds a lower `rev`.

**Return the new mark**: the latest `opened_at` you read. It never goes back: if that is earlier than `mark`, or nothing came, return `mark`.
