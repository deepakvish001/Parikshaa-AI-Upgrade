You have a string `tape` and want to build a string `tune`, both of lowercase letters. **Find the smallest number of pieces needed, or `-1` if `tune` cannot be built.**

- Each piece is a non-empty block of neighbouring letters from `tape`.
- A block may be used **forward or backward**.
- Blocks may overlap and may be used again.
- The pieces, joined in order, must give exactly `tune`.

Write the function `fewestPieces(tape, tune)` (in Python and C: `fewest_pieces`) that returns this number.
