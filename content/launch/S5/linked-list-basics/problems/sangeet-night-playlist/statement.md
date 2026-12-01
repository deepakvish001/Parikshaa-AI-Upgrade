At Priya didi's sangeet night, her cousin Aarav runs the music. His playlist is a chain of songs: each song only knows which song comes after it. One song is the **current song**. At the start it is the first song.

Guests keep walking up to Aarav with requests, so he types `q` commands:

- `add x`: put song `x` **right after the current song**. The current song does not change. If the playlist is empty, `x` becomes the only song and the current song.
- `del`: remove the current song. The song after it becomes the current song. If the removed song was the **last** one, the **first** song becomes the current song.
- `next`: the song after the current one becomes the current song. From the last song, it goes back to the first song.
- `first`: the first song becomes the current song.

If the playlist is empty, `del`, `next` and `first` do nothing.

**After every command, print the current song (or `0` if the playlist is empty). At the end, print the whole playlist from the first song, or `EMPTY` if no song is left.**

Write four functions that change one playlist: `addAfter(x)`, `deleteCurrent()`, `moveNext()` and `goFirst()` (in Python and C: `add_after`, `delete_current`, `move_next`, `go_first`). **Each one must take `O(1)` time**: a playlist can have `10^5` songs and there are up to `5 · 10^4` commands. You may build real nodes with pointers or references, or keep the nodes in arrays (an array pool), where an index plays the role of a pointer and `-1` plays the role of `nullptr` / `null`.

> **Note:** A song number can appear more than once in the playlist. Two songs with the same number are still two different nodes, and `del` removes only the current one.
