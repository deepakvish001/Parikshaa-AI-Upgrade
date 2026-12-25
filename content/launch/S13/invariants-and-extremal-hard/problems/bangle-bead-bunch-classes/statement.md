A magician has `m` bead bangles. A bangle is a closed ring of beads, so its last bead is next to its first bead. There are `c` colours, and colour `i` has its own bunch size `k_i`. The magician knows these tricks:

- **vanish**: if `k_i` beads of colour `i` sit next to each other on the bangle, he can make all `k_i` of them disappear, and the thread closes up;
- **appear**: at any place of the bangle he can put in `k_i` new beads of colour `i`, all next to each other;
- **turn**: he can rotate the bangle, or flip it over so that its beads are read in the opposite direction.

He can use the tricks as often as he likes, in any order. A bangle may even become a bare thread with no beads. A bare thread can get new beads again.

**For every bangle, find the smallest number of a bangle whose present look it can be turned into.** Every bangle can keep its own look, so the answer for bangle `j` is at most `j`.

The beads are given in runs, because a bangle can have very many beads. Neighbouring runs may have the same colour.

Write the function `sameBangle(k, bangles)` (in Python and C: `same_bangle`) that returns the `m` answers.
