Parcels are stacked on a trolley; only the top one can be removed. Process `q` commands:

- `+ w`: put a parcel of weight `w` on top;
- `-`: take the top off. On an empty trolley nothing happens, and it is **not** a change;
- `u`: undo the newest change (a `+`, or a `-` that really moved a parcel) not yet undone. Undoing `+` removes that parcel; undoing `-` puts the same parcel back. If there is none, nothing happens;
- `?`: print the lightest weight on the trolley, or `EMPTY`.

An undo is not a change, so it cannot be undone: two undos reverse the two newest changes. After `+ 5`, `+ 3`, `-`, `u`, `u` only the parcel of weight 5 is left.

**Print the answer to every `?`.**

Write four functions: `pushParcel(w)`, `popParcel()`, `undoLast()` and `lightest()` (in Python and C: `push_parcel`, `pop_parcel`, `undo_last`, `lightest`). `lightest()` returns `-1` for an empty trolley. Every function must be `O(1)`: there can be 200000 commands and a tall pile.
