A long string of small flags hangs over the bicycle repair street. Each flag has a colour written as a lowercase letter, so the string is a word `s`. A shop wants a piece of it whose colours read as the word `p`.

A piece is `|p|` flags in a row. The shop can use a piece if it already reads `p`, or if it reads `p` after **swapping two flags that hang next to each other inside the piece, at most once**.

**Count the starting places of the pieces the shop can use.**

Write the function `countPlaces(s, p)` (in Python and C: `count_places`) that returns this count.
