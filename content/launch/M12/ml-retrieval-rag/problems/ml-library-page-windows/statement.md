Cut a 1-D array of **token ids** (whole numbers that stand for words) into windows of `size` tokens that overlap.

**Write `cut_page(tokens, size, overlap)`.** Two neighbouring windows share `overlap` tokens.

- The first window starts at place 0, and each next one starts `size - overlap` places after the one before.
- As soon as a window reaches the last token, **no more windows are cut**. So no window lies wholly inside another.
- The last window may have fewer than `size` tokens. Keep it, and fill its empty places with `-1`.

**Return two integer arrays**: `starts`, the first place of each window, shape `(m,)`, and `table`, the windows, shape `(m, size)`. With no tokens, `m = 0`. Do not change `tokens`.
