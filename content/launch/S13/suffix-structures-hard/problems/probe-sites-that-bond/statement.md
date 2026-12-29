**Count the pairs of sites `(i, j)`, `i < j`, that bond.** A strand of `n` beads is the string `s` of lowercase letters. Site `i` starts at bead `i` and goes right, with a probe length `a[i]`.

Sites `i` and `j` **bond** if the `a[i] + a[j]` beads starting at `i` and the `a[i] + a[j]` beads starting at `j` all lie on the strand and have the same types in the same order. The two stretches may overlap.

Write `bondingPairs(s, a)` (in Python and C: `bonding_pairs`) that returns this count.
