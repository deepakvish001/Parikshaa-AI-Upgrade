**Write the class `PagedRows`**, which inherits the old class `PageReader` and also offers the interface `Rows`, so that pages of results read as one sequence.

`PageReader(server)` is given and may not be changed:

- `pageSize()` and `pageCount()` cost nothing. There may be 0 pages.
- `loadPage(number)` asks the server for one page and returns its items. Pages are numbered **from 1**. Every page is full, only the last may be shorter; it has at least one item.

`PagedRows(server)` keeps these three methods exactly as they are, and adds the ones of `Rows`. Here places are counted **from 0** over all pages:

- `size()`: how many items there are in all.
- `get(index)`: the item at this place, or the word `none` when there is no such place.
- `take(start, count)`: a new list of at most `count` items from place `start` on, in order; shorter or empty when the items end. The caller may change the list.

A page is slow to load, so `Rows` must load as little as possible:

- Creating the object loads nothing. `size()` needs only the last page.
- With pages of 3, page 1 stands for places 0 to 2, page 2 for 3 to 5, and so on, also when the last page is shorter. `get` and `take` load only the existing pages of the places asked for, the lower page first.
- A page that `size`, `get` or `take` has loaded is **kept, and they never load it again**. Pages that the old program loads with `loadPage` do not count as kept.
- Every `PagedRows` has pages of its own.

In Python the old methods are `page_size`, `page_count` and `load_page`.
