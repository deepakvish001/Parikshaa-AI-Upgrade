**For every bangle, find the smallest number of a bangle whose present look it can be turned into.** A bangle is a closed ring of beads. There are `m` bangles and `c` colours, and colour `i` has a bunch size `k_i`.

Allowed, any number of times, in any order:

- **vanish**: remove `k_i` neighbouring beads of colour `i`;
- **appear**: insert `k_i` new neighbouring beads of colour `i` anywhere;
- **turn**: rotate the bangle, or flip it so it is read in the opposite direction.

A bangle may become a bare thread with no beads, and a bare thread can get beads again. Every bangle can keep its own look, so the answer for bangle `j` is at most `j`.

Beads are given in runs, because a bangle can have very many. Neighbouring runs may have the same colour.

Write `sameBangle(k, bangles)` (in Python and C: `same_bangle`) that returns the `m` answers.
