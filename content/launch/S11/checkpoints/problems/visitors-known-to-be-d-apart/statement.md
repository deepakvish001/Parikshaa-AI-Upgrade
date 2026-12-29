After every note, print the number of pairs of visitors whose entry times are forced to be exactly `D` apart.

- There are `n` visitors, each entering once at an unknown minute. `m` notes are read one by one.
- A note `u v w` says visitor `u` entered exactly `w` minutes after visitor `v` (negative `w` means earlier).
- A note that cannot be true together with the notes accepted before it is **thrown away**; every other note is accepted.
- A pair is a **D-pair** if the accepted notes force the gap to be exactly `D`, in either order, even if no note names both.

Visitors may enter at the same minute. A pair is counted once, and nobody pairs with himself.

Write the function `knownPairs(n, d, notes)` (in Python and C: `known_pairs`). **Return the number after each note.**
