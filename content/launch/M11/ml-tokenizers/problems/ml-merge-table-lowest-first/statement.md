A letter sorting office got a finished tokenizer from another city. It is a table of **joins**: row $r$ holds three numbers `left, right, made` and says that `left` directly before `right` may become the one token `made`. The row's place, 0 for the top one, is its **rank**.

To cut a word, start from its symbols and repeat:

1. Look at all pairs of neighbours that the word has **now** and that stand in the table. If there is none, the word is done.
2. Take the pair with the **lowest rank**.
3. Go through the word from left to right and replace every place of this pair by `made`. A symbol that has just been used cannot be used again: with the row `7, 7, 300` the word `7 7 7` becomes `300 7`.

The table was put together by hand, so do not trust more than this:

- `made` says nothing about the rank. A large number may stand at the top.
- Two rows may make the same token out of different pairs.
- A row may need a token that only a **lower** row makes.

**Write `encode_words(words, table)`.** `words` is a list of 1-D `int64` arrays of different lengths, and `table` is an `int64` array of shape `(m, 3)` with different pairs in its rows. Return a list with one 1-D integer array of tokens per word, in the same order. Do not change the inputs. Many words of a text are equal, and that is worth using.

The program around your function reads the cases and prints the results.
