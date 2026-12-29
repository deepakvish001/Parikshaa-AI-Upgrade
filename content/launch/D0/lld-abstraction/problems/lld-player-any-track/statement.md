**Write the tracks `PlainTrack`, `RunTrack` and `StepTrack` and the class `Player`**, so that the player plays every track in the same way and never sees how it is stored.

A note is a whole number, and one note sounds for one second. The interface `Track` is given: `seconds()` returns the length of the track, and `noteAt(second)` returns the note of that second, counted from `0`. The player asks only for seconds that exist.

- `PlainTrack(notes)`: the list holds the note of each second.
- `RunTrack(packed)`: the list holds pairs, a note and how many seconds it lasts. `60 3 64 1` sounds as `60 60 60 64`.
- `StepTrack(first, steps)`: the first note, then for each later second how much the note goes up or down. `60` with the steps `2 -1` sounds as `60 62 61`. The list of steps may be empty.
- `Player()` starts without a track:
  - `load(track)` puts a track in, at its beginning.
  - `play(count)` returns the list of the next `count` notes and moves on. Near the end there are fewer; at the end, or without a track, the list is empty.
  - `left()` returns how many seconds are not played yet, `0` without a track.
  - `rewind()` goes back to the beginning of the track.

**Two players may play the same track at once**, each at its own place. The program around your classes also has a track of its own, `LoopTrack`, which repeats another track.

In Python the method is `note_at`.
