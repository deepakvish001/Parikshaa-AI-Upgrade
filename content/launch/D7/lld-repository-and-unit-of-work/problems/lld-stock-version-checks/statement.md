**Write the classes `StockStore` and `StockEditor`**, so that two people who change the same item never wipe out each other's work without noticing.

Given: `Snapshot` with `name`, `amount` and `version`, which never changes once made, and two interfaces, `Store` and `Step`.

`StockStore()` is a `Store`:

- `add(name, amount)` puts in a new item with version 1 and returns true. A known name: false, nothing changes.
- `read(name)` returns a snapshot of the item as it is now, or nothing when the name is unknown.
- `write(snapshot, amount)` compares the version of the snapshot with the item's version now. **Equal**: the item gets the new `amount`, its version grows by 1, returns true. **Not equal**, or an unknown name: returns false, nothing changes. A write of the same amount is a write too: the version grows.

`StockEditor(store, tries)` changes items in any `Store`, also in one that is not yours. `Step` has one method, `next(amount)`: the new amount, or `-1` when the step is not possible.

- `change(name, step)` makes one try: `read` the item once, ask the step for the new amount once, `write` it once. When the write returns false, somebody was faster: **make another try from the beginning**, with a fresh read and the step asked again. It makes at most `tries` tries and returns one word:
  - `done`: a write returned true.
  - `missing`: the read found nothing.
  - `refused`: the step gave `-1`; nothing is written.
  - `conflict`: the last allowed try failed too.

The program's own store sits between your editor and your store. It counts the calls and sometimes lets another person write just before you.

"Nothing" is `None` in Python, `null` in Java and JavaScript, an empty `optional<Snapshot>` in C++.
