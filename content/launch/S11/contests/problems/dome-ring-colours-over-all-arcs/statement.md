The planetarium dome has `n` lamps fixed in a circle. Lamp `i` has colour `c_i`, and lamp `n` is next to lamp `1`.

A **show** picks a start lamp and a length `L` from `1` to `n`, and switches on `L` lamps going clockwise from the start. Every pair (start, length) is its own show, so there are `n · n` shows. Its **richness** is the number of different colours that are switched on.

**Find the sum of the richness of all `n · n` shows.**

Write the function `arcColours(n, c)` (in Python and C: `arc_colours`) that returns this sum.
