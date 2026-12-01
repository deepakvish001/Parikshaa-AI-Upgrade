The school library has one computer kiosk near the door. It shows one page at a time and keeps a **history** of the pages, like a browser. The kiosk starts on the page `home`. Three commands work on it:

- `visit x`: open the page `x`. It goes right after the current page in the history and becomes the current page. Every page that was **ahead** of the old current page is thrown away.
- `back k`: go back `k` pages. If fewer than `k` pages are behind, go back as far as possible, to the first page.
- `forward k`: go forward `k` pages. If fewer than `k` pages are ahead, go forward as far as possible, to the last page.

Opening a page with the same name as the current one still makes a new entry. If nothing is behind (or ahead), the kiosk stays where it is.

**After each command, print the name of the page on the screen.**

Keep the history as a **doubly linked list**: each page is a node with a link to the page behind it and a link to the page ahead. Write three functions that work on the current node `cur` and return the page now shown: `visitPage(x)`, `goBack(k)` and `goForward(k)` (in Python and C: `visit_page`, `go_back`, `go_forward`). You may use real nodes, or an array pool where an index plays the role of a pointer and `-1` plays the role of `nullptr` / `null`.

> **Note:** The sum of all `k` is at most `10^6`, so walking one page at a time is fast enough. The trap is the ends: stop when there is no page left on that side.
