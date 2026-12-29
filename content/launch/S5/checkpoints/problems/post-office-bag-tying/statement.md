Bags arrive one by one on a pile, and equal grades on top are tied together. Find the final pile.

Every bag has a **grade**, and each new bag goes on top. If the top two bags have the same grade `g`, they are tied into one bag of grade `g + 1`, which stays on top. This repeats while the top two grades are equal. Only then does the next bag arrive.

**Return the grades of the pile after the last bag, from bottom to top.**

Write the function `tieBags(grades)` (in Python and C: `tie_bags`).
