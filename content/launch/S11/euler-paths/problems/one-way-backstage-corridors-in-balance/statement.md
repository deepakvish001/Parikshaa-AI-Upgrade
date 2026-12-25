A theatre has `n` doors backstage, joined by `m` corridors. Each corridor joins two different doors, and two doors may have several corridors. During the show, the stage manager wants **every corridor to be one-way**, so that actors never collide.

So that no door gets crowded, at every door **the number of corridors leading out and the number leading in must differ by at most 1**.

**Choose a direction for every corridor.** It can always be done.

Write the function `orientCorridors(n, corridors)` (in Python and C: `orient_corridors`) that returns a string of `m` characters. For corridor `u v`, the character is `>` if it goes from `u` to `v`, and `<` if it goes from `v` to `u`.
