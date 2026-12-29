`n` lamps stand in a circle. A **pattern** says for every lamp whether it is on or off. **Two neighbouring lamps may not both be on**; lamp `n` and lamp `1` are also neighbours.

A **show** is a pattern that moves one lamp forward every second, round and round. So two patterns that are rotations of each other give the same show.

A show is **dull** if the pattern looks the same again before it has made one full turn. For example, with 4 lamps, `1010` is dull, because it looks the same after 2 steps. The pattern with all lamps off is dull too.

**Count the different shows that are safe and not dull**, modulo `1000000007`.

Write the function `countShows(n)` (in Python and C: `count_shows`). You have `t` independent cases.
