A potters' village dries its pots on one very long line with places `1` to `n`. At the start, pot number `i` stands at place `i`. The potters only ever rearrange stretches of the line. There are `q` actions of three types, each with two places `l` and `r`:

- `1 l r`: **turn** the stretch. The pots at places `l..r` now stand in the opposite order.
- `2 l r`: **swap neighbours** in the stretch. The pots at places `l` and `l + 1` exchange places, so do those at `l + 2` and `l + 3`, and so on up to `r`. The stretch has an even number of places.
- `3 l r`: **count the sun**. Only places `l, l + 2, l + 4, ...` up to `r` get sun now. Report the sum of the pot numbers standing there.

**Answer every action of type 3.**

Write the function `sunnySums(n, actions)` (in Python and C: `sunny_sums`) that returns these sums in order.
