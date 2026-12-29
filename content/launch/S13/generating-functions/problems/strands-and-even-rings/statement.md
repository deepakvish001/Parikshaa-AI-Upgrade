**Count the different displays that use each of `n` numbered beads exactly once, modulo `998244353`.** Beads are numbered `1` to `n`, and are threaded into two sorts of pieces:

- a **strand**: a line of one or more beads. A strand and its reverse are the same.
- a **ring**: a closed circle with an **even** number of beads, at least 4. It can be turned and flipped over, and all these views are the same ring.

Every strand gets one of `s` thread colours, and every ring one of `r` thread colours. Different pieces may share a colour. The pieces have no order on the display.

Two displays are different if some two beads are neighbours in one but not in the other, or some piece has another colour.

Write `countDisplays(n, s, r)` (in Python and C: `count_displays`) that returns this number.
