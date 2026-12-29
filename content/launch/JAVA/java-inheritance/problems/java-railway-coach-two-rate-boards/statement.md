Write `Coach`, `AcCoach extends Coach` and `Train`. An AC coach keeps the old rate board **and hangs a second board with the same name** in front of it; each can be rewritten separately.

- `Coach(long rate)` has a field `long rate`.
- `AcCoach(long rate, long extra)` gives the inherited field `rate` and declares **its own field** `long rate` with `rate + extra`.
- `long printed()`: the `Coach` board, for both kinds.
- `long charged()`: the `Coach` board for a plain coach, the AC board for an AC coach.
- `Train` keeps coaches in order of `add(Coach c)`, with `Coach get(int i)` (from 1), `void reprint(int i, long v)` (rewrites the `Coach` board), `void revise(int i, long v)` (rewrites the AC board; nothing for a plain coach) and `long total()`, the sum of `charged()`.

The program also reads the boards **directly**, through a `Coach` variable and, for an AC coach, an `AcCoach` variable.
