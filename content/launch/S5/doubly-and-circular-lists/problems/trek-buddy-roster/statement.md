Deep copy a linked list whose cards also point to a buddy, then answer operations on both lists.

Card `p` has a tent number `val[p]`, `next[p]`, and `buddy[p]` (`0` for none), which can point at any card, even itself. The chain starts at card `h` and passes every card once.

The copy has new cards with ids `n + 1` to `2n`, **in list order**: the copy of card `h` is `n + 1`, of the second card `n + 2`, and so on. Every arrow of the copy points at the matching card of the copy.

Then operations name a card `x` from `1` to `2n`:

- `val x`, `bud x`, `nxt x`: print its tent number, buddy id, or next id (`0` for none);
- `setval x v`: set the tent number;
- `setbud x y`: set the buddy (`y` from `0` to `2n`).

**Print the answer to every `val`, `bud` and `nxt`.** A change to one card never changes another.

Write `copyRoster(n, h, val, next, buddy)` (in Python and C: `copy_roster`) that fills cards `n + 1` to `2n`.

> **Note:** Buddy arrows left pointing at originals, or originals under new names, are not a deep copy.
