**List every letter square that can be made from the words.** All words are different and have the same length `L`. A square has `L` rows and `L` columns, each row is a word from the list, and the same word may be used in several rows. It is a **letter square** if, for every `k`, the `k`-th row read from left to right and the `k`-th column read from top to bottom give the same word.

For example, `bat`, `ate`, `ten` as rows make a letter square: the columns read `bat`, `ate`, `ten` too.

Write the function `wordSquares(words)` (in Python and C: `word_squares`). Each square is its `L` rows from top to bottom. Give the squares in dictionary order of the first row, then of the second row, and so on.
