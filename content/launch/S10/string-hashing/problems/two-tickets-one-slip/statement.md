A newspaper prints the results of a lottery. There are `n` ticket codes, all of length `m`, made of lowercase letters. The same code may be listed more than once.

A clerk can mix up two codes if they are **different** and one of these is true:

- they differ in exactly one position;
- swapping two neighbouring letters of one code gives the other.

**Count the pairs of list entries `(i, j)` with `i < j` that a clerk can mix up.**

Write the function `closePairs(m, tickets)` (in Python and C: `close_pairs`) that returns this count.
