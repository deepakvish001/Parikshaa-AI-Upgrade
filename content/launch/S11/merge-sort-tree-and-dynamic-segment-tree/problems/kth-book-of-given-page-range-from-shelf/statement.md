The course shelf of a university library holds `n` books in one row, at positions `1` to `n`. The book at position `i` has `pages[i]` pages.

A student stands at position `l` and walks to the right, looking only at books with at least `x` and at most `y` pages. **For each student, find the position of the `k`-th such book at position `l` or later, or `-1` if there are fewer than `k`.**

The students come one after another, and each question is **locked** with the previous answer. You get a number `e` instead of `l`, and the real start is `l = e XOR last`. Here `last` is the answer printed for the previous student. For the first student, and after an answer of `-1`, `last` is `0`.

Write the function `kthBooks(pages, asks)` (in Python and C: `kth_books`), where each question is `(e, k, x, y)`. It returns the answers in order.
