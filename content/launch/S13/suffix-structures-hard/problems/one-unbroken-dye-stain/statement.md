A strand has `n` beads, and the string `s` of lowercase letters gives their types. For each pattern (a non-empty string) there is a special dye. When the dye of a pattern is poured on the strand, it finds every place where the pattern occurs and stains all beads of all these places. Places may overlap, and a bead can be stained more than once.

A pattern is **tidy** if it occurs at least once and the stained beads form one unbroken run. So there is no clean bead between two stained beads. Two places that only touch, one ending right before the other begins, leave no clean bead between them.

**Count the different tidy patterns.**

Write the function `oneStain(s)` (in Python and C: `one_stain`) that returns this count.
