Find the `k`-th note played by a song written with repeats.

A **sheet** is a string made of notes and repeats, one after another:

- a note is one small letter, and it is played once;
- a repeat is a whole number followed by a sheet in brackets, like `3(ab)`. It plays the inside that many times: `ababab`. The inside can hold repeats too.

So `x2(a2(b))` is played as `xabbabb`.

**Return the `k`-th note that is played.** Notes are counted from 1. If the song is shorter than `k` notes, the answer is `-`.

Write the function `kthNote(sheet, k)` (in Python and C: `kth_note`) that returns that one character.
