**Write a class `NewServer`, the new home of a gas agency's shard that moves while people go on booking cylinders.**

A row is a booking: `key` (a whole number) and `value` (cylinders). The old server gives each change, a put or a delete, a number: 1, 2, 3 and so on. A delete may name a key that has no row.

- **Copy.** The old server reads its rows page by page, as they are at that moment. A page lands later; pages land in any order, some twice.
- **Catch up.** Each change made after the start is also sent as a message. Messages arrive in any order, some twice, some only when asked for.
- **Switch.** The old server stops. When no change is missing, the new server takes over. Later changes reach it directly, with the next numbers.

The program makes one `NewServer(start)`; `start` is the number of the last change before the move.

- `page(rows)`: a page lands, a list of `(key, number, value)`. `number` is the change that wrote this value.
- `change(number, key, value)`: a message or, after the switch, a direct change. `value` is `None` for a delete.
- `missing(last)`: the old server has stopped at change `last`. Return, sorted, all numbers from `start + 1` to `last` that `change` has not brought. A number seen only in a page is still missing.
- `rows()`: called only after the switch. Return a list of `(key, value)`, sorted by key.

Even after the switch, old pages and messages may arrive again. `rows()` must be exactly what all changes leave when done in the order of their numbers: no row lost, none brought back.

**In Java, C++ and JavaScript.**

- Java and C++: `page` gets a list of `Row`, with `key`, `number` and `value`. `rows` returns a list of `Booking`, with `key` and `value`.
- For a delete, the `value` given to `change` is `null` (Java, type `Integer`) or `nullopt` (C++, type `optional<int>`).
- JavaScript: `page` gets an array of arrays `[key, number, value]`. `rows` returns an array of arrays `[key, value]`. The `value` of a delete is `null`.
