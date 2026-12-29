A tape `s` uses only the letters `a` to `j`, and a **piece** is a non-empty block of its neighbouring letters. **Split all pieces into groups of pieces that look alike, and count the groups.**

- Two pieces **look alike** if some codebook turns the first into the second.
- A codebook replaces every letter by one letter, and two different letters never get the same new letter.
- So `aab` and `ccj` look alike, but `aab` and `cjj` do not.
- Each codebook is chosen freely for each pair of pieces.

Write the function `countShapes(s)` (in Python and C: `count_shapes`).
