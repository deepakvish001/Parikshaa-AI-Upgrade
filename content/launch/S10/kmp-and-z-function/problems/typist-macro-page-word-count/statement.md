Count how many times the word `p` appears in the page built by macro `q`.

There are `q` macros, numbered `1` to `q`, each of one of two kinds:

- `L x`: the macro types the single small letter `x`.
- `C i j`: the macro types all of macro `i` and then all of macro `j`. Both have smaller numbers. `i` and `j` may be equal.

Macro `q` is run once on an empty page. The page can be far too long to store. Appearances may share letters.

**Return the count modulo `1000000007`.**

Write the function `countInPage(q, kind, left, right, p)` (in Python and C: `count_in_page`). For macro `v` from 1 to `q`: `kind[v]` is `L` or `C`; for `L`, `left[v]` is the letter's number (`a` is 0); for `C`, `left[v]` and `right[v]` are the two macros.
