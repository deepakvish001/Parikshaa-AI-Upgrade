An electricity board keeps the readings `r[1..n]` of the meters in one lane. It wants to bill in blocks of `u` units. A group of meters is **neat** for `u` if every reading in the group leaves the **same remainder** when divided by `u`.

You get `q` events, in order:

- `1 i x`: the reading of meter `i` becomes `x`.
- `2 l r`: **print the largest `u` for which meters `l` to `r` are neat.** If there is no largest one, because every `u` works, print `0`.

Write the function `billingUnits(reading, events)` (in Python and C: `billing_units`) that returns the answers of the type 2 events.
