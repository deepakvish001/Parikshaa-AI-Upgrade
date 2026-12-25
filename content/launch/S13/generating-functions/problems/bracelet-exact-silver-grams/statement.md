A lab jeweller threads exactly `n` beads on a closed ring to make a **bracelet**. A bead can hold `0, 1, 2, ..., m` grams of silver. There are `c_i` different kinds of beads that hold `i` grams, and plenty of beads of every kind.

A bracelet has no first bead. It can be turned, and it can also be flipped over. Two bracelets are the same if turning, flipping, or both makes one look exactly like the other, bead by bead.

**Count the different bracelets of `n` beads that hold exactly `w` grams of silver in total, modulo `998244353`.**

A bracelet of 1 bead or of 2 beads is allowed. With 2 beads, only the two kinds matter, not their order.

Write the function `countBracelets(n, w, kinds)` (in Python and C: `count_bracelets`) that returns this number; `kinds[i]` is `c_i`.
