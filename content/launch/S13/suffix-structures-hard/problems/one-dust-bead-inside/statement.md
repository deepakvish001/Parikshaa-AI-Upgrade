**For each of `q` designs `p`, count the places of its dusty copies.** The strand is the string `s` of lowercase letters.

A **dusty copy** of `p` is a place of `|p| + 1` consecutive beads from which you can take out **one bead that is not the first and not the last** so the rest, in order, are exactly `p`. The removed bead may be of any type, even one used in `p`.

A place is given by its first bead and counts once, even if several beads could be removed. Places may overlap.

Write `dustPlaces(s, designs)` (in Python and C: `dust_places`) that returns the counts in order of the designs.
