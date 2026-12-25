A chemist lays probes on a strand of `n` beads. The bead types are the string `s` of lowercase letters. Site `i` is the place that starts at bead `i` and goes to the right, and its probe has a length `a[i]`.

Two different sites `i` and `j` **bond** if the strand reads the same from both of them for at least `a[i] + a[j]` beads. In other words, the `a[i] + a[j]` beads that start at bead `i` and the `a[i] + a[j]` beads that start at bead `j` must all lie on the strand and must have the same types in the same order. The two stretches may overlap.

**Count the pairs of sites `(i, j)` with `i < j` that bond.**

Write the function `bondingPairs(s, a)` (in Python and C: `bonding_pairs`) that returns this count.
