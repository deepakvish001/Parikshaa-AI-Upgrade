After each house is connected or disconnected, count the pipe pieces in the ground.

- The way to a house is a string of letters. Each letter is one turn and needs one piece of pipe.
- Houses whose ways begin with the same letters **share** those pieces.
- There are `q` changes. `+ s` connects a house at way `s`. `- s` disconnects one house at way `s`.
- Two or more houses may have the same way.
- A piece stays only while at least one connected house uses it.

**After every change, return the number of pieces in the ground.** At the start there are none.

Write the function `pipePieces(kinds, ways)` (in Python and C: `pipe_pieces`).
