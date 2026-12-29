A substation's old daily readings have to be copied into the new system. The load runs at night on the substation's own computer, and there the power goes often. Next night the same program is simply started again. Ravi, who looks after it, says: "It begins from the first day every time, and it never gets to the end."

**Write `fill(first, last, days, board, store)`.** It copies all days from `first` to `last`, both included, oldest first, in chunks of `days` days (the last chunk may be shorter). For each chunk it calls these three, once each, in the order that you find right:

- `board.fetch(a, b)`: the readings from day `a` to day `b`, both included, as a list;
- `store.write(readings)`: puts such a list into the new table. Writing a reading again does no harm;
- `store.save(text)`: keeps one text for you, in place of the one before.

`store.saved()` returns the text kept last, also after the power was gone, or `None` when there is none. Nothing else survives: every night starts `fill` afresh.

The power can go at any `fetch`, `write` or `save`. That call then does **nothing**, and the program ends there. When the program starts again it must go on after the last chunk that was finished, and must lose no reading. **Ravi may change `days` between two nights.** When everything has been copied, a further night fetches nothing.

`add_days(day, n)` is given: it returns the day `n` days later, as text. Days like `"2024-03-01"` can be compared with `<`.
