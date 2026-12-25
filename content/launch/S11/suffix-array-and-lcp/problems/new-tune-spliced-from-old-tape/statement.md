Ustad Karim has one old tape of his teacher's riyaz. It is written as a string `tape`, one lowercase letter for each note. He wants to build a new tune `tune` by splicing.

Each piece must be a non-empty block of neighbouring notes from the tape. He may play the block **forward or backward**. The tape can be copied, so blocks may overlap and may be used again. The pieces, joined in order, must give exactly `tune`.

**Find the smallest number of pieces needed, or `-1` if the tune cannot be built.**

Write the function `fewestPieces(tape, tune)` (in Python and C: `fewest_pieces`) that returns this number.
