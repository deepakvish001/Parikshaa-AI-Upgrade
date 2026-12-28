Most notes in the archive are far shorter than a training row, so several notes are packed into one row. **The program in the starter does this, and it has bugs.** It never crashes. But in training, the first words of a note are guessed as if the note before them mattered, and a model trained this way starts a fresh note badly.

**Repair `fill_rows(notes, width)`.** `notes` is a list of 1-D integer arrays, each with 1 to `width` words. The notes must behave as if each were alone:

1. **Packing.** Take the notes in the given order. A note goes right behind the one before it when all of it fits in the current row; otherwise it starts a new row, and the old row is never used again. Places that no note fills are **empty**.
2. **`tokens`**, shape `(R, width)`: the words; `0` at an empty place. The number `0` is also a real word.
3. **`places`**, shape `(R, width)`: the place of the word inside its own note, from 0; `0` at an empty place.
4. **`may_look`**, boolean, shape `(R, width, width)`: `may_look[r, i, j]` is true when place `i` of row `r` may look at place `j`: both hold words of the same note and `j ≤ i`. An empty place looks at nothing and nothing looks at it.
5. **`goals`**, shape `(R, width)`: the next word of the same note, which the model must guess; `-1` at the last word of a note and at an empty place.

Return `tokens, places, may_look, goals`. Two notes may hold the same words and are still two notes.
