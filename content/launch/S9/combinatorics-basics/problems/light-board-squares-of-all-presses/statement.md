**Add up the square of the board's reading over all `2^n` sets of switches, modulo `1000000007`.**

- A board has 30 bulbs, numbered 0 to 29. All start off.
- Switch `i` is wired to some bulbs, written as a number `x[i]`: bit `b` of `x[i]` is 1 when the switch is wired to bulb `b`.
- Pressing a switch **flips** each of its bulbs.
- You pick any set of switches, possibly none, and press each picked switch once.
- The **reading** is the sum of `2^b` over the bulbs `b` that are on.
- Two switches with the same wiring are still different switches.

Write the function `sumSquares(x)` (in Python and C: `sum_squares`) that returns this sum.
