A tile maker's printing drum colours tiles one after another. There are `N` glaze pots, numbered `0` to `N - 1`. The drum is set to a number `a`.

The first tile, tile `0`, gets pot `1 mod N`. After that, each tile gets the pot **(pot of the previous tile × a) mod N**. So tile `i` gets pot `a^i mod N`.

Sooner or later the pots repeat in a fixed cycle. **Find two numbers:**

- `mu`: the first tile that belongs to the cycle (tiles before it have colours that never come back),
- `lam`: the length of the cycle, that is, the smallest positive length after which the colours repeat.

In other words, `mu` is the smallest `i` for which some later tile has the same pot as tile `i`, and `lam` is the distance to the first such tile.

Write the function `colourLoop(a, N)` (in Python and C: `colour_loop`). You get `t` drums.
