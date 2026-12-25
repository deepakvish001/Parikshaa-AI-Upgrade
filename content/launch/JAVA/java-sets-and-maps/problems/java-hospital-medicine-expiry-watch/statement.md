A hospital store keeps one medicine. Its stock is noted by expiry day. Nurses want to follow "the first stock that lasts till day `d` or later", and keep following it while the store changes.

**Write the class `Store`** with three methods:

- `void add(int day, int units)`: `units` more units that expire on `day` come in.
- `long discard(int today)`: throw away all stock with expiry day **before** `today` and return how many units were thrown.
- `SortedMap<Integer, Long> from(int day)`: the stock (expiry day to units) with expiry day `day` or later. What you return must **stay up to date**: later `add` and `discard` calls must show in it.

The program calls `from` once for every `watch` and keeps the returned map. A `peek k` prints the first day of the `k`-th kept map and its units.
