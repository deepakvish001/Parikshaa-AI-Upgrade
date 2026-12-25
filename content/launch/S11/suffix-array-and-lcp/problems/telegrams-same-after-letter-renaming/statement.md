A telegraph office sends secret messages. Before sending, a clerk may rename the letters with a codebook: every letter is replaced by one letter, and two different letters never get the same new letter.

You have one long tape `s` that uses only the letters `a` to `j`. A **piece** is a non-empty block of neighbouring letters of the tape.

Two pieces **look alike** if some codebook turns the first into the second. So `aab` and `ccj` look alike, but `aab` and `cjj` do not. Each codebook is chosen freely for each pair of pieces.

**Split all pieces into groups of pieces that look alike, and count the groups.**

Write the function `countShapes(s)` (in Python and C: `count_shapes`).
