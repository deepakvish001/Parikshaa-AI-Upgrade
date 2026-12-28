A college library has a question helper. Before it can search a page, the page must be cut into short pieces. The page is already a row of **token ids** (whole numbers that stand for words).

Every piece is a window of `size` tokens. Two pieces that follow each other share `overlap` tokens, so that a sentence on the border is not lost:

- the first window starts at place 0, and each next window starts `size - overlap` places after the one before it;
- as soon as a window reaches the last token of the page, **no more windows are cut**. So no piece lies wholly inside another one;
- the last window may have fewer than `size` tokens. It is kept, and its empty places are filled with `-1`.

**Write `cut_page(tokens, size, overlap)`.** `tokens` is a 1-D integer array. Return two integer arrays: `starts`, the first place of each window, with shape `(m,)`, and `table`, the windows, with shape `(m, size)`. A page with no tokens has `m = 0` windows. Do not change `tokens`.

The program around your function reads the cases and prints the results.
