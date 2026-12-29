**Count the positions of `text` where `word` matches with at most one wrong letter, and give the first such position.** Both are lowercase letters.

A position **fits** if the piece of `text` that starts there, as long as `word`, differs from `word` in **at most one** place. The piece must lie fully inside `text`. No letters are added or removed.

Write the function `nearMatches(text, word)` (in Python and C: `near_matches`) that returns the count and the first position. Positions start at 1.
