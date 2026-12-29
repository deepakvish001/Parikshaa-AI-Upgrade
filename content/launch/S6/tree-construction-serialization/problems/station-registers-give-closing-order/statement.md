From two registers of a binary tree of stations, print the station codes in closing order.

Every station has at most a **left** and a **right** line going further. Codes are `1` to `n`, each used once.

- The **opening register** lists a station first, then everything on its left line, then everything on its right line.
- The **track register** lists everything on the left line, then the station, then everything on the right line.
- Closing order: everything on the left line, then everything on the right line, and **only then the station itself**.

**Return the station codes in closing order.**

Write the function `closingOrder(opening, track)` (in Python and C: `closing_order`).
