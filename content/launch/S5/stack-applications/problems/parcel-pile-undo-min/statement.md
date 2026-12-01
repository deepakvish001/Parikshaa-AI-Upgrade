At the Itarsi railway parcel office, Ramesh stacks parcels on one trolley, one on top of another. Only the top parcel can be taken off. The clerk often asks: **"what is the lightest parcel on the trolley right now?"** And when Ramesh makes a mistake, the clerk says **"undo"**, and the last change is reversed.

You get `q` commands, one per line:

- `+ w`: put a parcel of weight `w` on top.
- `-`: take the top parcel off. If the trolley is empty, nothing happens, and this command is **not** a change.
- `u`: undo. Reverse the newest change (a `+` or a `-` that really moved a parcel) that has not been undone yet. Undoing a `+` takes that parcel off again; undoing a `-` puts that same parcel back on top. If there is no such change, nothing happens.
- `?`: print the weight of the lightest parcel on the trolley, or `EMPTY` if there is none.

An undo is not a change itself: it can never be undone. Two undos in a row reverse the two newest changes, one after the other. For example, after `+ 5`, `+ 3`, `-`, `u`, `u` the trolley holds only the parcel of weight 5.

**For every `?`, print the answer on its own line.**

Write four functions: `pushParcel(w)`, `popParcel()`, `undoLast()` and `lightest()` (in Python and C: `push_parcel`, `pop_parcel`, `undo_last`, `lightest`). `lightest()` returns `-1` for an empty trolley. Every function must take `O(1)` time: there can be 200000 commands and a very tall pile, so scanning the pile on each `?` is too slow.
