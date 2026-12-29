**Write the classes `Song` and `Folder`**, so that folders inside folders can be heard as one sequence of songs, and nothing is opened before it is needed.

Two interfaces are given. `Entry` is anything that can stand in a folder; its one method `walk()` returns a new `SongWalk` over all the songs in it. `SongWalk` has two methods:

- `hasNext()`: true when a song is still to come. Calling it again changes nothing.
- `next()`: returns the name of the next song and moves on, or `none` when there is none. It also works without a `hasNext()` before it.

Your classes are both an `Entry`:

- `Song(name)`: its walk gives that one name.
- `Folder()`: `add(entry)` puts an entry at the end. Its walk gives all the songs of the first entry, then all of the second, and so on. An entry without any song is passed over in silence.

The program has an entry of its own, `Remote`: a folder on another machine. It writes down each `walk()` that is called on it and each song that is taken from its walk. So **the walk of a folder must be lazy**:

- `Folder.walk()` calls nothing on the entries.
- `hasNext()` and `next()` call `walk()` on an entry only when all the entries before it are used up and no song has been found yet. Each entry is opened once in a walk.
- `hasNext()` never takes a song with `next()`. A call of `next()` takes one song and looks no further.

Several walks may be open on the same folder, each at its own place. The library does not change while a walk is in use. Your classes must not ask which class an entry is.

In Python the first method of a walk is `has_next`.
