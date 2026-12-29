Under updates, find how often the breaker trips when machines `l` to `r` are switched on, starting at heat `h`.

The breaker's **heat** is a whole number from `0` to `c - 1`. Switching on machine `i` of `n` adds `w[i]`. **If the heat becomes `c` or more, the breaker trips. After a trip the heat is exactly `0`**; the extra is lost. It is reset at once and the next machine follows.

There are `q` events, in order:

- `1 i x`: now `w[i] = x`.
- `2 l r h`: the heat is `h`, and machines `l, l+1, ..., r` are switched on in this order. **Print how many times the breaker trips and the heat at the end.**

A question changes nothing. Write the function `breakerRuns(c, w, events)` (in Python and C: `breaker_runs`) that returns one pair (trips, heat) for each type 2 event.
