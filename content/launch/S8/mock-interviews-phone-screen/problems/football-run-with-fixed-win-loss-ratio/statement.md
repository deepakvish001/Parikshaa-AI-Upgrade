A football club writes its results as one string: `W` for a win, `L` for a loss, `D` for a draw.

A spell is a run of neighbouring matches. A spell is **balanced** if its wins and losses are in the ratio `p : q`, that is, `wins × q = losses × p`. Draws do not count. So a spell of only draws is balanced too.

**Find the length of the longest balanced spell**, counting all its matches, draws included.

Write the function `longestSpell(n, p, q, result)` (in Python and C: `longest_spell`) that returns this length, or `0` if no spell is balanced.
