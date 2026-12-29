`n` doors are joined by `m` corridors. Each corridor joins two different doors, and two doors may have several corridors.

Make **every corridor one-way** so that at every door **the number of corridors leading out and the number leading in differ by at most 1**.

**Choose a direction for every corridor.** It can always be done.

Write the function `orientCorridors(n, corridors)` (in Python and C: `orient_corridors`) that returns a string of `m` characters. For corridor `u v`, the character is `>` if it goes from `u` to `v`, and `<` if it goes from `v` to `u`.
