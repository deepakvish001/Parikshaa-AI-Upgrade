Farhan's typing machine stores `q` macros, numbered `1` to `q`. Each macro is one of two kinds:

- `L x`: the macro types the single small letter `x`.
- `C i j`: the macro types all of macro `i` and then all of macro `j`. Both have smaller numbers. `i` and `j` may be equal.

Farhan presses macro `q` once on an empty page. The page can become far too long to store.

**Count the places where the word `p` appears on the page, modulo `1000000007`.** Appearances may share letters.

Write the function `countInPage(q, kind, left, right, p)` (in Python and C: `count_in_page`). For macro `v` from 1 to `q`: `kind[v]` is `L` or `C`; for `L`, `left[v]` is the letter's number (`a` is 0); for `C`, `left[v]` and `right[v]` are the two macros.
