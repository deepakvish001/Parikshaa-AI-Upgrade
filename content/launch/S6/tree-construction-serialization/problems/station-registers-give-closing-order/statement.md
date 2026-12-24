A branch line starts at one head station. Every station has at most two lines going further: a **left** line and a **right** line. Each station has its own code from `1` to `n`.

The line map is lost, but two registers remain.

- The **opening register** lists a station first, then everything on its left line, then everything on its right line.
- The **track register** lists everything on the left line first, then the station, then everything on the right line.

Winter closing is done in another way: everything on the left line is closed, then everything on the right line, and **only then the station itself**.

**Print the station codes in closing order.**

Write the function `closingOrder(opening, track)` (in Python and C: `closing_order`).
