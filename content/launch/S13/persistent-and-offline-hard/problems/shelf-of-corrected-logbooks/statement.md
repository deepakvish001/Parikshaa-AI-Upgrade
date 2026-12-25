The depth log of an old well is a book with `n` pages, and each page holds one number. The first book has number `0`, and page `i` of it holds `p[i]`.

Then a clerk writes `q` more books. Book `j`, for `j = 1, 2, ..., q`, is made like this: he takes an older book `f[j]` (any book from `0` to `j - 1`), copies all its pages, and changes only one page: page `x[j]` of the new book holds `v[j]`. This may be the number that was there already. The older book stays as it is.

Now all `q + 1` books are put on a shelf in sorted order. To compare two books, look for the **first page on which they differ**. The book with the smaller number on this page comes first. If the two books are equal on all pages, the book with the smaller book number comes first.

**Print the book numbers in the order of the shelf.**

Write the function `shelfOrder(p, copies)` (in Python and C: `shelf_order`) that returns this order.
