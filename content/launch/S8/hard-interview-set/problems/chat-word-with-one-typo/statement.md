A chat app keeps one long message `text`, all lowercase letters. Ravi searches for a `word`, but he may have typed one letter wrong.

A position of `text` **fits** if the piece that starts there, as long as `word`, differs from `word` in **at most one** place. The piece must lie fully inside `text`. No letters are added or removed.

**Count the positions that fit, and give the first of them.**

Write the function `nearMatches(text, word)` (in Python and C: `near_matches`) that returns the count and the first position. Positions start at 1.
