There are `n` ticket codes, all of length `m`, made of lowercase letters. The same code may be listed more than once.

Two codes can be mixed up if they are **different** and one of these is true:

- they differ in exactly one position;
- swapping two neighbouring letters of one code gives the other.

**Count the pairs of list entries `(i, j)` with `i < j` that can be mixed up.**

Write the function `closePairs(m, tickets)` (in Python and C: `close_pairs`) that returns this count.
