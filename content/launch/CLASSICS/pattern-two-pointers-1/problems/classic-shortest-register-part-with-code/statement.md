The old issue register of a village library was typed into one long string `text`. The librarian remembers a short code `word`. A part of the register **hides** the code if the letters of `word` appear in that part **in the same order**, with any other letters allowed between them.

A part is a piece of `text` whose letters stand next to each other (a substring).

**Find the shortest part of `text` that hides `word`.** If several parts have the shortest length, take the one that starts furthest to the left. If no part hides the code, the answer is `-`.

Write the function `smallestPart(text, word)` (in Python and C: `smallest_part`) that returns the part itself.
