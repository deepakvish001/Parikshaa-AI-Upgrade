Keep a station's train cards as records that are never written over. A change makes a **new card**, and anyone who kept the old one still has the old facts.

**Write `Train` and three functions.**
- `Train`: a named tuple with fields `number`, `platform`, `late` (minutes late), in that order. The driver calls `Train(number, platform, late)`, reads `t.number`, `t[2]` and unpacks `a, b, c = t`.
- `delay(t, m)`: returns a new card that is `m` minutes later than `t`.
- `move(t, p)`: returns a new card with platform `p`.
- `worst(trains)`: returns the card with the largest `late`; if several tie, the one with the smallest `number`.

The driver keeps the list of cards and prints them.
