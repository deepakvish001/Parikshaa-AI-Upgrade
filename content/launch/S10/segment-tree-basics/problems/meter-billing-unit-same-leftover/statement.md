Under updates, find the largest `u` for which all readings from `l` to `r` leave the same remainder.

`r[1..n]` are the readings of the meters in one lane. A group of meters is **neat** for `u` if every reading in it leaves the **same remainder** when divided by `u`.

There are `q` events, in order:

- `1 i x`: the reading of meter `i` becomes `x`.
- `2 l r`: **print the largest `u` for which meters `l` to `r` are neat.** If there is no largest one, because every `u` works, print `0`.

Write the function `billingUnits(reading, events)` (in Python and C: `billing_units`) that returns the answers of the type 2 events.
