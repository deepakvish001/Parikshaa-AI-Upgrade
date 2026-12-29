There are `n` books in a row, and book `i` has the code `a[i]`. Picking a number `d ≥ 1` puts each book in the tray numbered by the **remainder** of its code after dividing by `d`.

There are `q` questions, each with `l` and `r`. **Find the biggest `d` that puts all books from position `l` to position `r` in the same tray.** If every `d` works (all codes in the stretch are equal, or there is only one book), the answer is `0`.

Write the function `sameRemainder(a, queries)` (in Python and C: `same_remainder`) that returns the answer of each question in order.
