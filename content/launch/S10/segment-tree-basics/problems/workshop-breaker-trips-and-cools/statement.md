A workshop has `n` machines, switched on one after another. Its breaker keeps a **heat** level, a whole number from `0` to `c - 1`.

When machine `i` is switched on, `w[i]` is added to the heat. **If the heat becomes `c` or more, the breaker trips. After a trip the heat is exactly `0`**; the extra part is lost. The man at the workshop resets it at once and goes on with the next machine.

You get `q` events, in order:

- `1 i x`: now `w[i] = x`.
- `2 l r h`: the heat is `h`, and machines `l, l+1, ..., r` are switched on in this order. **Print how many times the breaker trips and the heat at the end.**

A question changes nothing. Write the function `breakerRuns(c, w, events)` (in Python and C: `breaker_runs`) that returns one pair (trips, heat) for each type 2 event.
