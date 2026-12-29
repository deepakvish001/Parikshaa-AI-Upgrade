Two words `A` and `B` are given; each letter is one thread colour. A game starts from a word `a` that is a stretch of `A` and a word `b` that is a stretch of `B`. **Count the pairs of starting words `(a, b)` for which the player who moves first can force a win.**

- A stretch is a non-empty run of neighbouring letters.
- Two players move in turns.
- A move picks **one** of the two words and adds one letter **at its right end**, so that the longer word is still a stretch of its own strip. The other word stays as it is.
- A player who cannot move loses.
- Pairs are counted by their words: the same word found at several places of a strip counts once.

Write the function `winningPairs(A, B)` (in Python and C: `winning_pairs`) that returns the count.
