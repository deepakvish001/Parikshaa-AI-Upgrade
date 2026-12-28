A cloth shop wants a model to read its reviews. A model takes numbers in a table, so every word needs a number and every review needs the same width.

**Step 1: the word list, from the old reviews only.** Count how many times each word occurs in `train` (twice in one review counts as two). Keep the words that occur at least `min_count` times. Order them by count, largest first; equal counts go in alphabetical order. If more than `max_words` are left, keep the first `max_words`.

**Step 2: the ids.** Id `0` is padding (an empty place) and id `1` is an unknown word. The words of the list get `2, 3, 4, ...` in their order.

**Step 3: the rows.** Each review in `new` becomes one row of `width` ids. A longer review keeps its **last** `width` words, because people give their verdict at the end. A shorter one starts at the left and is filled with `0` on the right.

**Write `reviews_to_rows(train, new, min_count, max_words, width)`.** `train` and `new` are lists of reviews, and a review is a list of words. Return four things:

- `words`: the word list, in the order of its ids
- `ids`: an integer array of shape `(len(new), width)`
- `mask`: an integer array of the same shape, `1` where a real word stands (an unknown word is real) and `0` at padding
- `share`: the number of ids equal to `1` divided by the number of ones in `mask`, or `0` if the mask has no one
