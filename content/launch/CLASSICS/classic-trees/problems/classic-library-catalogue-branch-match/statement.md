A college library keeps its catalogue as a binary tree of shelf cards. Every card has a code (codes may repeat), and may have a left card and a right card below it. An assistant finds an old chart, which is also a binary tree of cards.

**Is there a card in the catalogue such that this card, with everything below it, is exactly the old chart?** Exactly means the same codes in the same places, with no card missing and no card extra.

Write the function `isBranch(n, val, left, right, m, sval, sleft, sright)` (in Python and C: `is_branch`) that returns `1` for yes and `0` for no.
