**Find the length of the longest balanced spell in a string of results.** `W` is a win, `L` a loss and `D` a draw.

A spell is a run of neighbouring matches. It is **balanced** if its wins and losses are in the ratio `p : q`, that is, `wins × q = losses × p`. Draws do not count in the ratio, so a spell of only draws is balanced too.

The length counts all matches of the spell, draws included.

Write the function `longestSpell(n, p, q, result)` (in Python and C: `longest_spell`) that returns this length, or `0` if no spell is balanced.
