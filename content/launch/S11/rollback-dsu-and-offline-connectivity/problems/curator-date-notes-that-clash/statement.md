There are `n` exhibits, and a note `u v d` says exhibit `v` was made `d` years after exhibit `u` (negative `d` means earlier). Process `q` lines:

- `+ u v d`: pin a new note. Pinned notes are numbered `1, 2, 3, ...` in the order of the `+` lines.
- `- j`: take down note number `j`. It is on the board at that moment.
- `? u v`: ask about two exhibits, using only the notes on the board now.

Two exhibits are **in one bundle** if a chain of notes on the board joins them, in any direction; an exhibit is always in a bundle with itself. A bundle **clashes** if no choice of years makes all its notes true together.

**For each `?` line print `unknown` if `u` and `v` are not in one bundle, `clash` if their bundle clashes, and otherwise the year of `v` minus the year of `u`.** A clash in another bundle changes nothing.

Write the function `dateNotes(n, lines)` (in Python and C: `date_notes`) that returns the answers to the `?` lines.
