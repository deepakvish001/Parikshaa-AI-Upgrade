`n` scouts sit in a ring around the camp fire, numbered `1` to `n`. Scout `i` sits next to scout `i + 1`, and scout `n` sits next to scout `1`. At first every scout is a troop of one, with a scarf colour of its own.

Then `q` things happen, one after another:

- `1 a b`: the troops of scouts `a` and `b` join into one troop with one colour. If they are already one troop, nothing changes.
- `2 a`: scout `a` leaves his troop and becomes a troop alone, with a new colour. The others stay together. If he is already alone, nothing changes. He does not change his seat.

A **stretch** is a longest block of neighbouring seats whose scouts are all in one troop. If the whole ring is one troop, that is 1 stretch.

**After each of the `q` events, find the number of stretches.**

Write the function `countStretches(n, events)` (in Python and C: `count_stretches`) that returns the `q` numbers in order.
