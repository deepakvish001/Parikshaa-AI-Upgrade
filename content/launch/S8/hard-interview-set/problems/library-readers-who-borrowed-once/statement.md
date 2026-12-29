**For each question `l r`, count the card numbers that appear exactly once among the entries `l` to `r`.**

Entry `i` of a library register holds `id[i]`, the card number of the reader who borrowed a book. There are `q` questions, each giving two positions `l` and `r`.

A card that appears twice or more in the range does not count at all.

Write the function `onceOnly(id, queries)` (in Python and C: `once_only`) that returns the answers in the order of the questions.
