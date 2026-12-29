**Count the starting places in the word `s` where a piece of `|p|` letters can be turned into the word `p`.**

- A piece is `|p|` letters in a row.
- A piece counts if it already reads `p`, or if it reads `p` after **swapping two neighbouring letters inside the piece, at most once**.

Write the function `countPlaces(s, p)` (in Python and C: `count_places`) that returns this count.
