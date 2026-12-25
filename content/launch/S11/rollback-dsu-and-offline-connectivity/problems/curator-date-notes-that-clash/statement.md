The curator of the town museum does not know in which year any of its `n` exhibits was made. She only has notes on a board. A note `u v d` says: exhibit `v` was made `d` years after exhibit `u` (a negative `d` means earlier).

Over time she works through `q` lines:

- `+ u v d`: she pins a new note. Pinned notes are numbered `1, 2, 3, ...` in the order of the `+` lines.
- `- j`: she takes down note number `j`. It is on the board at that moment.
- `? u v`: she asks about two exhibits, using only the notes on the board now.

Two exhibits are **in one bundle** if a chain of notes on the board joins them, in any direction. An exhibit is always in a bundle with itself. A bundle **clashes** if no choice of years makes all its notes true together.

**For each `?` line print `unknown` if `u` and `v` are not in one bundle, `clash` if their bundle clashes, and otherwise the year of `v` minus the year of `u`.** A clash in another bundle changes nothing.

Write the function `dateNotes(n, lines)` (in Python and C: `date_notes`) that returns the answers to the `?` lines.
