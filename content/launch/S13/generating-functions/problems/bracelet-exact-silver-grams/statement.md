**Count the different bracelets of `n` beads that hold exactly `w` grams of silver in total, modulo `998244353`.**

A bead holds `0, 1, 2, ..., m` grams. There are `c_i` kinds of beads with `i` grams, and plenty of each kind.

A bracelet is a closed ring with no first bead. It can be turned and flipped over. Two bracelets are the same if turning, flipping or both makes them look exactly alike, bead by bead.

A bracelet of 1 or 2 beads is allowed. With 2 beads, only the two kinds matter, not their order.

Write `countBracelets(n, w, kinds)` (in Python and C: `count_bracelets`) that returns this number; `kinds[i]` is `c_i`.
