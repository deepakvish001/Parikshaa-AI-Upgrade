Turn reviews (lists of words) into a table of word ids of one width.

**Word list, from `train` only.** Count each word (twice in one review counts as 2). Keep words occurring at least `min_count` times, ordered by count, largest first; ties alphabetically. Keep at most `max_words` (the first ones).

**Ids.** `0` is padding, `1` an unknown word; list words get `2, 3, 4, ...` in order, so ids 2, 3 and so on are known words.

**Rows.** Each review in `new` becomes `width` ids. A longer review keeps its **last** `width` words; a shorter one starts at the left and is filled with `0` on the right.

**Write `reviews_to_rows(train, new, min_count, max_words, width)`.** Return:

- `words`: the word list in id order
- `ids`: integers `(len(new), width)`
- `mask`: same shape, `1` for a real word (unknown is real), `0` at padding
- `share`: ids equal to `1` divided by the ones in `mask`, or `0` if none
