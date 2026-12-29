There are `N` glaze pots, numbered `0` to `N - 1`, and tile `i` (from tile `0`) gets pot `a^i mod N`. So tile `0` gets pot `1 mod N`, and each next tile gets **(pot of the previous tile × a) mod N**. The pots sooner or later repeat in a fixed cycle. **For each of `t` drums, find two numbers:**

- `mu`: the first tile that belongs to the cycle. It is the smallest `i` for which some later tile has the same pot as tile `i`.
- `lam`: the length of the cycle, that is, the distance from tile `mu` to the first later tile with the same pot.

Write the function `colourLoop(a, N)` (in Python and C: `colour_loop`).
