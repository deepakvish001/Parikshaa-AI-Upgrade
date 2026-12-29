Count the palindrome substrings of a very long string given as runs, and find the longest.

The string is given as `m` **runs**: each run is a letter and a number, and means "this letter this many times". Two runs next to each other always have different letters.

A **mirror piece** is a block of neighbouring letters of the full string that reads the same from both ends. Pieces at different places count separately.

**Return the number of mirror pieces and the length of the longest one.**

Write the function `bannerMirrors(letters, lengths)` (in Python and C: `banner_mirrors`).
