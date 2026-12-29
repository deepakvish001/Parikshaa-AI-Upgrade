Write the class `Store` for one medicine whose stock is noted by expiry day.

- `void add(int day, int units)`: `units` more units expiring on `day` come in.
- `long discard(int today)`: throw away all stock with expiry day **before** `today` and return how many units were thrown.
- `SortedMap<Integer, Long> from(int day)`: the stock (expiry day to units) with expiry day `day` or later. It must **stay up to date**: later `add` and `discard` calls must show in it.

The program calls `from` once per `watch` and keeps the returned map. A `peek k` prints the first day of the `k`-th kept map and its units.
