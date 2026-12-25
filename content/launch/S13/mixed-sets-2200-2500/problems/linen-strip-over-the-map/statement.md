An old treasure map shows `n` buried chests. Chest `i` is a point `(x_i, y_i)` and holds `g_i` gold coins. No two chests are at the same point.

You want to lay one straight strip of linen over the map, in **any** direction. The strip is endless in its direction, and it covers everything between its two parallel edges. A chest exactly on an edge is covered too. The covered chests must hold at least `W` coins in all.

**Find the smallest possible width of the strip.** The width is the distance between the two edges, and it may be `0`: then the strip is a line. Since the width can be irrational, give its **square** as a fraction `p/q` in lowest terms.

Write the function `narrowestStrip(n, W, x, y, g)` (in Python and C: `narrowest_strip`) that returns `p` and `q`.
