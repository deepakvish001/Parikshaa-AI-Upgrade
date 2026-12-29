Keep the page history of a kiosk with `visit`, `back` and `forward`.

It starts on page `home`.

- `visit x`: open page `x` right after the current page; every page **ahead** is thrown away.
- `back k`: go back `k` pages, or as far as possible.
- `forward k`: go forward `k` pages, or as far as possible.

Opening a page with the current page's name still makes a new entry.

**After each command, print the page on the screen.**

Keep a **doubly linked list** of pages. Write `visitPage(x)`, `goBack(k)` and `goForward(k)` (in Python and C: `visit_page`, `go_back`, `go_forward`) on the current node `cur`, returning the page shown. Real nodes or an array pool both work, with `-1` for `nullptr` / `null`.

> **Note:** The sum of all `k` is at most `10^6`, so one page at a time is fast enough. Stop at the ends.
