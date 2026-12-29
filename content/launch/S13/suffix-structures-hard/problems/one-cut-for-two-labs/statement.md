**Count the different fair patterns.** A strand is the string `s` of `n` lowercase letters. It is cut **once** between two neighbouring beads into a left and a right piece, both non-empty.

A pattern is a non-empty string; its places are all positions where it occurs, overlaps allowed. A place is **whole** if all its beads are in one piece; a place crossing the cut counts for nobody.

A pattern is **fair** if some cut gives both pieces the same number of whole places, at least 1. Different patterns may use different cuts.

Write `fairPatterns(s)` (in Python and C: `fair_patterns`) that returns this count.
