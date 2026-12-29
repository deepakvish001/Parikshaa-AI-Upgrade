Find the largest number of pearls a boat can hold when it goes from island `1` to exactly island `n`.

- Island `i` changes your bag by `pearl[i]`: positive adds pearls, negative is a toll.
- From island `i` the boat can sail only to island `i + 2` or `i + 3`.
- You get the value of every island where it stops, including the first and the last. The bag may go below zero.

**Return the largest total. If island `n` cannot be reached at all, print the word `NO`.**

Write the function `mostPearls(pearl)` (in Python and C: `most_pearls`). It gives back the best total, or says that island `n` cannot be reached; the starter code shows the exact form in your language.
