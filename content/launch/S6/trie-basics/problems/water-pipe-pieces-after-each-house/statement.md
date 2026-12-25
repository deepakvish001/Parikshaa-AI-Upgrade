A village water line starts at one tank. The way to a house is written as a string of letters: each letter is one turn to take, and it needs one piece of pipe. Houses whose ways begin with the same letters **share** those pieces.

`q` changes happen. `+ s` means a house at the way `s` gets a connection. `- s` means one house at the way `s` is disconnected. Two or more houses may have the same way. A piece of pipe stays in the ground only while at least one connected house uses it.

**After every change, find how many pieces of pipe are in the ground.** At the start there are none.

Write the function `pipePieces(kinds, ways)` (in Python and C: `pipe_pieces`).
