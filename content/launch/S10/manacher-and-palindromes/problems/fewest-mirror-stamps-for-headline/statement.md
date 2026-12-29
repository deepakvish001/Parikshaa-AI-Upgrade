Find the smallest number of palindrome stampings, each at most `w` letters wide, that print the text `s`.

A **mirror stamp** prints a block of neighbouring letters that reads the same forwards and backwards. A stamp of any such text can be made, up to **`w` letters wide**.

Stamps may overlap. A letter printed twice stays clean only if both prints give the same letter, so every stamp must match `s` at every place it touches. Every letter must be printed.

**Return the smallest number of stampings.**

Write the function `fewestStamps(s, w)` (in Python and C: `fewest_stamps`).
