A laboratory has `n` glass beads with the numbers `1` to `n`, one bead for each number. The team threads **all** beads into pieces for a display. There are two sorts of pieces:

- a **strand** is a line of one or more beads. It can be turned around, so a strand and its reverse are the same strand.
- a **ring** is a closed circle with an **even** number of beads, at least 4. It can be turned and flipped over, so all these views are the same ring.

Every strand gets one of `s` colours of thread, and every ring gets one of `r` colours of thread. Different pieces may have the same colour. The pieces have no order on the display.

**Count the different displays that use every bead exactly once, modulo `998244353`.** Two displays are different if some two beads are next to each other in one display but not in the other, or if some piece has another colour.

Write the function `countDisplays(n, s, r)` (in Python and C: `count_displays`) that returns this number.
