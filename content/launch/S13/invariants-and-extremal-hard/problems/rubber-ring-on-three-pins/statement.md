**Find three pins, not on one line, such that the circle through them has at most `k` pins strictly inside and at most `n - 3 - k` strictly outside.** There are `n` pins at different places. The circle may have any size and centre.

Pins on the circle are neither inside nor outside. If exactly three pins are on it, exactly `k` are inside. More pins may be on it.

One promise: no straight line with three or more pins has all other pins on one side of it. (Lines with three pins are fine if there are pins on both sides.) So a good circle exists for every `k` from 0 to `n - 3`.

Write `threePins(pins, k)` (in Python and C: `three_pins`) that returns the numbers of three such pins.
