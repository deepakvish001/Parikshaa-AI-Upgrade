**Count the different tidy patterns.** A strand is the string `s` of `n` lowercase letters. For a pattern (a non-empty string), stain all beads of all places where it occurs. Places may overlap.

A pattern is **tidy** if it occurs at least once and the stained beads form one unbroken run, with no clean bead between two stained ones. Two places that only touch, one ending right before the other begins, leave no clean bead.

Write `oneStain(s)` (in Python and C: `one_stain`) that returns this count.
