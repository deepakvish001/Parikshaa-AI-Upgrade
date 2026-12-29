**Write `fill(first, last, days, board, store)`**: copy old daily readings in chunks, so that a run stopped by a power cut goes on the next night where it ended.

The load runs at night on a substation's computer, where the power goes often. Today it begins from the first day every time and never gets to the end.

Copy all days from `first` to `last`, both included, oldest first, in chunks of `days` days (the last may be shorter). For each chunk call these three, once each, in the order that you find right:

- `board.fetch(a, b)`: the list of readings from day `a` to day `b`, both included;
- `store.write(readings)`: puts such a list into the new table. Writing a reading again does no harm;
- `store.save(text)`: keeps one text, in place of the one before.

`store.saved()` returns the text kept last, or `None`. Nothing else survives a power cut.

The power can go at any `fetch`, `write` or `save`. That call does **nothing**, and the program ends. The next night the same program starts again:

- it goes on after the last finished chunk and loses no reading;
- **`days` may have changed**;
- when everything has been copied, it fetches nothing.

The given `add_days(day, n)` returns the day `n` days later, as text. Days like `"2024-03-01"` can be compared with `<`.
