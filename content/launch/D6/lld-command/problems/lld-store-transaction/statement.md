**Write the classes `Put`, `Take` and `Transaction`**, so that a group of changes to a store happens as a whole or not at all.

Given are the class `Store`, which keeps whole numbers under names, with `has(key)`, `get(key)` (`0` for a missing key), `set(key, value)` and `remove(key)`, and the interface `Change`:

- `apply(store)` makes the change and returns `true`, or changes nothing and returns `false` (refused).
- `undo(store)` takes back a change that was made.

You write:

- `Put(key, value)`: sets the key to `value`. Never refused. Its undo restores what was there before, also when the key was missing.
- `Take(key, amount)`: makes the number under `key` smaller by `amount`. Refused when the key is missing or holds less than `amount`.
- `Transaction(store)`: starts in the state `open`.
  - `add(change)`: queues the change and returns `true`. The store is not touched yet.
  - `commit()`: applies the queued changes in order. If all are made, the state is `committed` and it returns `true`. At the first refusal it stops, undoes the changes already made, the last one first, sets the state to `failed` and returns `false`.
  - `rollback()`: drops the queue without touching the store, sets the state to `cancelled` and returns `true`.
  - `state()`: returns the state.

When the state is not `open`, then `add`, `commit` and `rollback` return `false` and do nothing. A refused change must not be undone.

The program uses several transactions on one store, and has a change of its own, `Note`, which writes into a diary.
