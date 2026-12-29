**Print the book numbers of all `q + 1` books in sorted order.** Book `0` has `n` pages, page `i` holding the number `p[i]`.

Book `j`, for `j = 1, 2, ..., q`, copies an older book `f[j]` (any from `0` to `j - 1`) and changes only one page: page `x[j]` holds `v[j]`, possibly the same number as before. The older book stays as it is.

To compare two books, look at the **first page on which they differ**: the smaller number comes first. Books equal on all pages are ordered by smaller book number.

Write `shelfOrder(p, copies)` (in Python and C: `shelf_order`) that returns this order.
