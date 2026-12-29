Places `1` to `n` are on one line; at the start pot number `i` stands at place `i`. There are `q` actions, each with two places `l` and `r`. **Answer every action of type 3.**

- `1 l r`: **turn** the stretch: the pots at places `l..r` now stand in the opposite order.
- `2 l r`: **swap neighbours**: the pots at places `l` and `l + 1` exchange places, so do those at `l + 2` and `l + 3`, and so on up to `r`. The stretch has an even number of places.
- `3 l r`: **count the sun**: only places `l, l + 2, l + 4, ...` up to `r` get sun now. Report the sum of the pot numbers standing there.

Write the function `sunnySums(n, actions)` (in Python and C: `sunny_sums`) that returns these sums in order.
