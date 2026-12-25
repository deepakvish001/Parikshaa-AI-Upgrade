A coin museum has `n` trays in a row, and the coin in tray `i` has value `value[i]`.

A guide walks from tray `l` to tray `r`, passing every tray in order. She **stops** at a coin when it is **worth strictly more than every coin she has passed on this walk**. So she always stops at tray `l`.

Coins are also valued again from time to time. There are `q` events, one after another:

- `1 i x`: the value of the coin in tray `i` becomes `x`.
- `2 l r`: a walk from tray `l` to tray `r`.

**For every event of type 2, find the number of stops.**

Write the function `countStops(value, events)` (in Python and C: `count_stops`) that returns the numbers in order.
