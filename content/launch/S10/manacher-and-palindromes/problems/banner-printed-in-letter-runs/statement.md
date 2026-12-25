A printing press prints a very long banner. The operator does not type it letter by letter. He types `m` **runs**: each run is a letter and a number, and means "print this letter this many times". Two runs next to each other always have different letters.

A **mirror piece** of the printed banner is a block of neighbouring letters that reads the same from both ends. Pieces at different places count separately.

**Find the number of mirror pieces of the banner and the length of the longest one.**

Write the function `bannerMirrors(letters, lengths)` (in Python and C: `banner_mirrors`) that returns both.
