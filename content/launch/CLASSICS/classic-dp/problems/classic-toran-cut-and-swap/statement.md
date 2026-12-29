**Decide whether the string `t` can be made from `s` by retying (scrambling) the whole of `s`.** Both have the same length and lowercase letters; you may choose every cut and every swap.

To retie a piece: a piece with one letter stays as it is. A longer piece is cut at one place into a left part and a right part, both with at least one letter. The two parts are then either kept in their order or swapped. After that, each part is retied by the same rule, on its own.

Write the function `canRetie(s, t)` (in Python and C: `can_retie`) that returns true or false.
