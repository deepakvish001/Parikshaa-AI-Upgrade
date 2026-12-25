A strand has `n` beads, and the string `s` of lowercase letters gives their types. Two labs want to study the strand, so it is cut **once**, between two neighbouring beads. The left lab gets the left piece and the right lab gets the right piece. Both pieces have at least one bead.

A pattern is a non-empty string. Its places in the strand are all the positions where it occurs; places may overlap. After the cut, a place is **whole** if all its beads are in one piece. A place with beads on both sides of the cut is broken and counts for nobody.

A pattern is **fair** if there is a cut after which both labs have the same number of whole places of this pattern, and this number is at least 1. Different patterns may use different cuts.

**Count the different fair patterns.**

Write the function `fairPatterns(s)` (in Python and C: `fair_patterns`) that returns this count.
