Find the message left after typing a string of keys with backspace and delete-word.

- `_` types a **space** (spaces are written as `_`).
- `<` is **backspace**: delete the last character. On an empty message nothing happens.
- `^` deletes the **last word**: first every space at the end, then every letter at the end, back to the previous space or the start. That previous space **stays**. On an empty message nothing happens.
- Any other key is a letter `a` to `z`, typed at the end.

There are `t` key strings. **For each, print the final message, or `EMPTY` if nothing is left.**

For example, in `aaj_mess__^canteen_chaloo<`, after `aaj_mess__` the `^` deletes two spaces and `mess`, leaving `aaj_`. Then `canteen_chaloo` is typed and `<` deletes the last `o`: `aaj_canteen_chalo`.

Write `typeMessage(keys)` (in Python and C: `type_message`). It must run in `O(len(keys))` time: 800000 keys must not take `800000²` steps.
