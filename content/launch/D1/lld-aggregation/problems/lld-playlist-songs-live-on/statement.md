**Write the classes `Song` and `Playlist`**, so that a song can be on many playlists and lives on when a playlist is deleted.

`Song(title, seconds)` has four methods:

- `title()` and `seconds()` return what the constructor got.
- `play()` plays the song once.
- `plays()` returns how often the song was played, `0` at the start.

`Playlist()` starts empty and has three methods:

- `add(song)` puts a song at the end. The same song may be added again; then it is on the playlist twice.
- `length()` returns the seconds of all its songs together. A song that is on it twice counts twice.
- `playAll()` plays every song of the playlist, from first to last. A song that is on it twice is played twice.

The program around your classes keeps all songs in its own library. It hands the **same** `Song` object to several playlists and also plays it directly. **All these plays count on that one song.** When a playlist is deleted, the program throws only the `Playlist` object away. Its songs keep their plays and stay on the other playlists.

In Python the last method is `play_all`.
