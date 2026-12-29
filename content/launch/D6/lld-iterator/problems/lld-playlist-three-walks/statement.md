**Write the class `Playlist` and its walks**, so that a program can go through the songs forwards, backwards, or only through those that a filter accepts, and never see the list inside.

Three things are given. `Song` has a `name` and its `minutes`. `SongFilter` has one method, `accepts(song)`, that answers true or false. `SongWalk` is what a walk can do:

- `hasNext()`: true when this walk still has a song to give. It may be called any number of times and never changes which song comes next.
- `next()`: returns the name of the next song and moves on. When nothing is left it returns `none`, however often it is called. It must also work when nobody called `hasNext()` before it.

`Playlist()` starts empty and has four methods:

- `add(song)`: puts a song at the end. The same name may be added again; it is one more song.
- `forward()`: a new walk from the first song to the last.
- `backward()`: a new walk from the last song to the first.
- `matching(filter)`: a new walk from first to last through the songs that `filter` accepts.

Every call returns a **new walk at its own beginning**, and a walk never changes the playlist. No song is added while a walk is in use.

The filters belong to the program around your classes. The starter has one class, `PlaylistWalk`, for your walks; you may change it or write more.

In Python the methods are `has_next` and `next`.
