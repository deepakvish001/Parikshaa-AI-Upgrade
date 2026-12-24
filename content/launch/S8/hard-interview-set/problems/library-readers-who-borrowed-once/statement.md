A library keeps a register of borrowed books. Entry `i` of the register holds the card number `id[i]` of the reader who borrowed. The librarian asks `q` questions. Each question gives two positions `l` and `r`.

**For every question, count the readers whose card number appears exactly once among the entries `l` to `r`.** A reader who appears twice or more in the range does not count at all.

Write the function `onceOnly(id, queries)` (in Python and C: `once_only`) that returns the answers in the order of the questions.
