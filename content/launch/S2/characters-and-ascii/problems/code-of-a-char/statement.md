**For each of `t` characters, print its code and its position in the alphabet, or `-` if it is not a letter.**

Position counts from 1: `a` and `A` are 1, `b` and `B` are 2, up to `z` and `Z` which are 26. A capital and its small letter share a position but have different codes.

Write two functions:

- `codeOf(c)` returns the code of character `c`;
- `alphabetPosition(c)` returns the position (1 to 26) if `c` is a letter, and 0, meaning not a letter, otherwise.

The surrounding program prints one line per key, and prints `-` when `alphabetPosition` returns 0.
