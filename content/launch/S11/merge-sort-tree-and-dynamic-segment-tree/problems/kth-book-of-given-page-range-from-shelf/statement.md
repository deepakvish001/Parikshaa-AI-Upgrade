`n` books stand in one row at positions `1` to `n`, and the book at position `i` has `pages[i]` pages. For each question, **find the position of the `k`-th book at position `l` or later with at least `x` and at most `y` pages, or `-1` if there are fewer than `k`.**

The questions are **locked** with the previous answer:

- You get a number `e` instead of `l`, and the real start is `l = e XOR last`.
- `last` is the answer to the previous question. For the first question, and after an answer of `-1`, `last` is `0`.

Write the function `kthBooks(pages, asks)` (in Python and C: `kth_books`), where each question is `(e, k, x, y)`. It returns the answers in order.
