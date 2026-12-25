The studio has two border strips, written as words `A` and `B`. Each letter is one thread colour.

Two weavers play a game with two words. At the start, the studio picks a word `a` that is a stretch of `A`, and a word `b` that is a stretch of `B`. A stretch is a non-empty run of neighbouring letters.

The weavers then move in turns. A move picks **one** of the two words and adds one letter **at its right end**, so that the longer word is still a stretch of its own strip. The other word stays as it is. A weaver who cannot move loses.

**Count the pairs of starting words `(a, b)` for which the weaver who moves first can force a win.** Pairs are counted by their words: the same word found at several places of a strip counts once.

Write the function `winningPairs(A, B)` (in Python and C: `winning_pairs`) that returns the count.
