**Choose any set of herbs, each at most once, and find the largest total strength of an allowed tonic.**

- There are `n` herbs. Herb `i` adds `strength[i]` units of strength and has a side-effect code `code[i]`.
- The code of a tonic is the bitwise OR of the codes of its herbs. A tonic with no herbs has code `0`.
- A tonic is allowed only if its code, read as a number, is **at most** `L`.

Write the function `bestStrength(L, code, strength)` (in Python and C: `best_strength`) that returns this total.
