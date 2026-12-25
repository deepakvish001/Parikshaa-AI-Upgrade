A railway coach has a rate board. An AC coach keeps that old board **and hangs a second board with the same name** in front of it. Both boards can be rewritten separately.

**Write `Coach`, `AcCoach extends Coach` and `Train`.**
- `Coach(long rate)` has a field `long rate`.
- `AcCoach(long rate, long extra)` gives the inherited field the value `rate` and declares **its own field** `long rate` with the value `rate + extra`.
- `long printed()` returns the `Coach` board. It is the same for both kinds.
- `long charged()` returns the `Coach` board for a plain coach and the AC board for an AC coach.
- `Train` keeps the coaches in the order of `add(Coach c)`. It has `Coach get(int i)` (numbered from 1), `void reprint(int i, long v)` that rewrites the `Coach` board, `void revise(int i, long v)` that rewrites the AC board (nothing happens for a plain coach), and `long total()`, the sum of `charged()` over all coaches.

The program also reads the boards **directly**: through a `Coach` variable, and through an `AcCoach` variable for an AC coach.
