A playlist is a chain of songs, and one of them is the **current song** (at the start, the first). Process `q` commands:

- `add x`: put song `x` **right after the current song**. The current song does not change. If the playlist is empty, `x` becomes the only song and the current one.
- `del`: remove the current song. The song after it becomes current; if the removed song was the **last**, the **first** song becomes current.
- `next`: the next song becomes current. From the last song it goes back to the first.
- `first`: the first song becomes current.

If the playlist is empty, `del`, `next` and `first` do nothing.

**After every command, print the current song (`0` if the playlist is empty). At the end, print the whole playlist from the first song, or `EMPTY`.**

Write four functions on one playlist: `addAfter(x)`, `deleteCurrent()`, `moveNext()` and `goFirst()` (in Python and C: `add_after`, `delete_current`, `move_next`, `go_first`). **Each must take `O(1)` time**: there can be `10^5` songs and up to `5 · 10^4` commands. You may build real nodes, or keep them in arrays (an array pool), where an index plays the role of a pointer and `-1` plays the role of `nullptr` / `null`.

> **Note:** A song number can appear more than once. They are still different nodes, and `del` removes only the current one.
