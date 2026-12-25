A pharmacy makes a tonic from herbs. There are `n` herbs. Herb `i` adds `strength[i]` units of strength and has a side-effect code `code[i]`.

The code of a tonic is the bitwise OR of the codes of all herbs in it. A tonic with no herbs has code `0`. The doctor allows a tonic only if its code, read as a number, is **at most** `L`.

**Choose any set of herbs, each at most once. What is the largest total strength of an allowed tonic?**

Write the function `bestStrength(L, code, strength)` (in Python and C: `best_strength`) that returns this total.
