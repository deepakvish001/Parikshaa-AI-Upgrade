**Write the classes `Hero` and `SaveShelf`**: a game that can save itself, and a shelf that keeps the saves of any game in a few named slots.

Two interfaces are given. `Memo` has no methods: it is a save that only its game understands. `Game` has `save()`, which returns a `Memo`, and `load(memo)`, which puts the game back to that moment.

`Hero()` is a `Game`. It starts with `0` coins and an empty bag.

- `earn(amount)` adds coins. `pick(item)` puts an item at the end of the bag; the same item may be there twice.
- `drop(item)` takes out the first such item; `false` if there is none, otherwise `true`.
- `coins()`, and `bag()`: the items in order.

`SaveShelf(limit)` has at most `limit` filled slots.

- `save(slot, game)` returns a word:
  - `locked`: the slot is locked; nothing changes.
  - `replaced`: the slot was filled. It gets the new save and is now the **newest** slot.
  - `saved`: a new slot is filled. If the shelf was at its limit, the oldest slot that is not locked is emptied first.
  - `full`: at the limit, and every slot is locked; nothing changes.
- `load(slot, game)`: loads that save into the game. `false` if the slot is empty. The order of slots stays.
- `lock(slot)`, `unlock(slot)`: `false` if the slot is empty, otherwise `true`, also when nothing changes.
- `slots()`: the filled slots, from oldest save to newest.

Call `game.save()` **exactly once** for `saved` and `replaced`, and never for `locked` and `full`. A save can be loaded many times, also into a new game of the same class.

The program has its own game, `Race`, on a second shelf.
