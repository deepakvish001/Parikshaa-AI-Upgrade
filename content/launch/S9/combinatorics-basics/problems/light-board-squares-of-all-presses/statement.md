A festival light board has 30 bulbs in a row, numbered 0 to 29. There are `n` switches. Switch `i` is wired to some bulbs, written as a number `x[i]`: bit `b` of `x[i]` is 1 when the switch is wired to bulb `b`. Pressing a switch **flips** each of its bulbs: off becomes on, and on becomes off.

All bulbs start off. You pick any set of switches, possibly none, and press each picked switch once. The **reading** of the board is the sum of `2^b` over the bulbs `b` that are on.

**Add up the square of the reading over all `2^n` sets of switches**, modulo `1000000007`. Two switches with the same wiring are still different switches.

Write the function `sumSquares(x)` (in Python and C: `sum_squares`) that returns this sum.
