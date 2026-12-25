A strand has `n` beads, and `s` gives their colours as lowercase letters. The **variety** of a strand is the number of different patterns on it, where a pattern is any run of one or more consecutive beads. Equal runs at different places count once.

Chemist Zoya has one drop of a brand-new paint. Its colour is not a letter and occurs nowhere on the strand. She must paint exactly one bead with it, and the other beads keep their colours.

**Find the bead to paint so that the variety after painting is as large as possible, and that variety.** If several beads give the largest variety, take the one with the smallest number. Beads are numbered from 1.

Write the function `bestBead(s)` (in Python and C: `best_bead`) that returns the bead and the variety.
