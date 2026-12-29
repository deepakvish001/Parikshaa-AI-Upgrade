**Write the class `Catalogue`** for artists, albums and tracks, so that a deletion takes away exactly what has to go and nothing else.

An artist has **own albums**. A **compilation** belongs to no artist and collects tracks that exist already. Own albums and compilations share one set of titles. A track is made on an own album; it is by the artist of that album and may have guests.

These methods return true, or false when they are refused; then nothing changes:

- `addArtist(name)`: refused if the artist is there.
- `addAlbum(title, artist)`: refused if the title is used or the artist is not there.
- `addCompilation(title)`: refused if the title is used.
- `addTrack(track, album)` makes a track at the end of an own album: refused if the track is there, or `album` is not an own album.
- `addGuest(track, artist)`: refused if one of them is not there, or the artist is on the track already.
- `include(track, compilation)` puts a track at the end of a compilation: refused if one of them is not there, `compilation` is an own album, or the track is on it already.
- `deleteAlbum(title)` deletes an own album or a compilation: refused if it is not there.
- `deleteArtist(name)`: refused if the artist is not there. It deletes all own albums of the artist and takes the artist off every track.

**After each deletion:**

1. A track goes when it has **no artist left**, or is on **no** own album and **no** compilation any more. It then also leaves every compilation.
2. A compilation that loses its last track by rule 1 goes too. One that was empty before stays.
3. All else stays, in its order. A name that is gone may be used again for something new.

The questions return lists, empty for a name that is not there:

- `tracks(title)`: the tracks of an own album or a compilation, in order.
- `artists(track)`: the album's artist first, then the guests in order of adding, without those deleted.
- `albums(artist)`: the artist's own albums and all albums and compilations with a track of the artist, in the order in which they were added to the catalogue.
- `allTracks()`: all tracks, in the order they were made.
- `hasAlbum(title)` returns true or false, also for compilations.

The program works with two catalogues at once.
