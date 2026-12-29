`n` trays stand in a row, and the coin in tray `i` has value `value[i]`. On a walk from tray `l` to tray `r`, a guide **stops** at a coin when it is **worth strictly more than every coin passed so far on this walk**. So she always stops at tray `l`.

There are `q` events:

- `1 i x`: the value of the coin in tray `i` becomes `x`.
- `2 l r`: a walk from tray `l` to tray `r`.

**For every event of type 2, find the number of stops.**

Write the function `countStops(value, events)` (in Python and C: `count_stops`) that returns the numbers in order.
