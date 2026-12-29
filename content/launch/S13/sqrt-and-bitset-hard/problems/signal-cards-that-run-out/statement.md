**For each wish, find the last minute at which it can still be done with the cards so far, or `0`.** There are `n` signals, each red or green. A card names three different signals; each use switches exactly those three. Cards may be used any number of times, in any order.

Line `i` of `q` is written at minute `i`:

- `1 e a b c`: a card with signals `a, b, c` arrives and works through minute `e`, inclusive.
- `2 k s_1 ... s_k`: a wish: **exactly** these `k` signals changed at the end, all others as before.

All card work for a wish happens within one minute, with cards working then. If it cannot be done even now, answer `0`. A wish changes nothing.

Write `lastMinutes(n, events)` (in Python and C: `last_minutes`) that returns the answers in order.
