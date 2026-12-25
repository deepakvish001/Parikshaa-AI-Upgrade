A library labels its shelves with codes. To make the codes for one hall, the librarian takes the letters of a single word and writes down **every different arrangement** of those letters, using each letter as many times as it appears in the word. The list is in dictionary order and the positions start at `1`.

For example, the letters of `aab` give the list `aab`, `aba`, `baa`.

**Given the word, find the position of the word itself in this list.** The position can be huge, so give it modulo `1000000007` (a prime).

Write the function `wordRank(word)` (in Python and C: `word_rank`) that returns this number.
