Two weavers take turns adding one knot at the right end of an empty border. The knot can have any of the first `k` colours (`a`, `b`, ...). There is a list of motifs, each **lucky** (`L`) or **unlucky** (`U`). **Find who wins and how many knots the finished border has.**

Right after a knot is added:

- if the border now ends with any unlucky motif, the weaver who added the knot **loses**;
- otherwise, if it ends with a lucky motif, that weaver **wins**;
- otherwise the game goes on.

Both play perfectly. A weaver who can force a win wants to finish in as few knots as possible. A weaver who is bound to lose wants the game to last as long as possible. If nobody can force a win, they knot for ever.

Write the function `borderGame(k, kinds, motifs)` (in Python and C: `border_game`). It returns the winner and the number of knots.
