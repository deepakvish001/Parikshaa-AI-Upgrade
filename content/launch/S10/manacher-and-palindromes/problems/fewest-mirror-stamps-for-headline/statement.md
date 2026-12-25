A printing press must print a headline `s` on a blank strip. It works only with **mirror stamps**: a stamp prints a block of neighbouring letters that reads the same forwards and backwards. A stamp of any such text can be made, but it can be **at most `w` letters wide**.

Stamps may overlap. A letter printed twice stays clean if both prints give the same letter, so every stamp must match the headline at every place it touches. Every letter must be printed.

**Find the smallest number of stampings that prints the whole headline.**

Write the function `fewestStamps(s, w)` (in Python and C: `fewest_stamps`) that returns that number.
