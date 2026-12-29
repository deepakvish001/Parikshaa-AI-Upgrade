**Find the smallest possible width of a strip that covers chests holding at least `W` coins, as its square `p/q`.** There are `n` chests. Chest `i` is a point `(x_i, y_i)` with `g_i` gold coins. No two are at the same point.

The strip may have **any** direction. It is endless in that direction and covers everything between its two parallel edges, edges included. The width is the distance between the edges, and may be `0` (a line).

Give the **square** of the width as a fraction in lowest terms.

Write `narrowestStrip(n, W, x, y, g)` (in Python and C: `narrowest_strip`) that returns `p` and `q`.
