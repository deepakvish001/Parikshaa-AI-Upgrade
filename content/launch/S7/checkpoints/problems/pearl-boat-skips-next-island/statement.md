There are `n` islands in a line, numbered `1` to `n`. Island `i` changes your bag by `pearl[i]` pearls: a positive number adds pearls and a negative number is a toll that takes them away.

A boat starts at island `1` and must **finish exactly at island `n`**. From island `i` it can sail only to island `i + 2` or island `i + 3`, never to the next one. You get the value of every island where the boat stops, including the first and the last. The bag may go below zero.

**Find the largest number of pearls at the end.** If island `n` cannot be reached at all, print the word `NO`.

Write the function `mostPearls(pearl)` (in Python and C: `most_pearls`). It gives back the best total, or says that island `n` cannot be reached; the starter code shows the exact form in your language.
