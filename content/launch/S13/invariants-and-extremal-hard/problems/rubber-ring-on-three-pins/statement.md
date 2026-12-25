A toy maker in Kondapalli sells a board with `n` pins, each at a different place. A round metal ring lies on the board. It must touch at least three pins. The ring can have any size, and its centre can be anywhere, also outside the board.

A child names a number `k`. The ring is good when

- **at most** `k` pins are strictly inside the ring, and
- **at most** `n - 3 - k` pins are strictly outside it.

Pins that touch the ring are neither inside nor outside. (If exactly three pins touch, exactly `k` are inside. More pins may touch.)

One promise about the board: no straight line with three or more pins has all other pins on one side of it. (Lines with three pins are fine as long as there are pins on both sides.) On every such board a good ring exists for every `k` from 0 to `n - 3`.

**Find three pins that do not lie on one line, such that the ring through them is good.**

Write the function `threePins(pins, k)` (in Python and C: `three_pins`) that returns the numbers of three such pins.
