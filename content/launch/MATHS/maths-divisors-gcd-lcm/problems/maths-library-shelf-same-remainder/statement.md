A library shelf holds `n` books in a row. Book `i` has the code `a[i]`. The librarian wants to sort a stretch of books into trays. She picks a number `d ≥ 1`, and each book goes to the tray numbered by the **remainder** of its code after dividing by `d`.

You get `q` questions. Each question gives `l` and `r`. **Find the biggest `d` that puts all books from position `l` to position `r` in the same tray.** If every `d` works (the codes in the stretch are all equal, or there is only one book), the answer is `0`.

Write the function `sameRemainder(a, queries)` (in Python and C: `same_remainder`) that returns the answer of each question in order.
