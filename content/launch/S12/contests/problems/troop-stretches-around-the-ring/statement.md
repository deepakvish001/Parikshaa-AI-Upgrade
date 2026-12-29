**After each of the `q` events, find the number of stretches in a ring of `n` scouts.**

- Scouts are numbered `1` to `n`. Scout `i` sits next to scout `i + 1`, and scout `n` sits next to scout `1`.
- At first every scout is a troop of one, with a colour of its own.
- `1 a b`: the troops of scouts `a` and `b` join into one troop. If they are already one troop, nothing changes.
- `2 a`: scout `a` leaves their troop and becomes a troop alone, with a new colour. The others stay together. A scout already alone changes nothing. Nobody changes seats.
- A **stretch** is a longest block of neighbouring seats whose scouts are all in one troop. If the whole ring is one troop, that is 1 stretch.

Write the function `countStretches(n, events)` (in Python and C: `count_stretches`) that returns the `q` numbers in order.
