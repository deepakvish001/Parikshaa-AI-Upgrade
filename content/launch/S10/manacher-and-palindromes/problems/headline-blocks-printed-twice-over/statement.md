A proof reader at a newspaper is looking for a printing fault in a line of letters `s`. A **mirror word** is a block that reads the same forwards and backwards. The fault is a mirror word printed **twice in a row**: a block `PP`, where `P` is a non-empty mirror word and the second copy starts right after the first ends.

**Count the faulty blocks in the line.** Blocks at different places are counted separately, even if their letters are the same. Blocks may overlap or lie inside one another.

Write the function `doubledPieces(s)` (in Python and C: `doubled_pieces`) that returns the count.
