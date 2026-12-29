Tokenize words with a ranked table of **joins**. Row $r$ holds `left, right, made`: `left` directly before `right` may become token `made`. Its place (0 at the top) is its **rank**. For each word, repeat:

1. Find the neighbour pairs the word has **now** that are in the table. None: the word is done.
2. Take the pair with the **lowest rank**.
3. Replace every place of this pair by `made`, left to right, without reusing a symbol: with row `7, 7, 300`, `7 7 7` becomes `300 7`.

The table is hand-made:

- `made` says nothing about rank.
- Two rows may make the same token out of different pairs.
- A row may need a token that only a **lower** row makes.

**Write `encode_words(words, table)`.** `words` is a list of 1-D `int64` arrays of different lengths, and `table` is an `int64` array of shape `(m, 3)` with different pairs in its rows. Return a list with one 1-D integer array of tokens per word, in the same order. Do not change the inputs. Many words are equal; use that.
