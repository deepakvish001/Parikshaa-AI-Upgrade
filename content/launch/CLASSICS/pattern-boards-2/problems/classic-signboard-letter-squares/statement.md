A railway station is making a square tile board. The painter has a list of different words, all with the same length `L`. The board has `L` rows and `L` columns, one letter on each tile, and each row is a word from the list. The same word may be used in several rows.

The board is a **letter square** if, for every `k`, the `k`-th row read from left to right and the `k`-th column read from top to bottom give the same word.

For example, `bat`, `ate`, `ten` as rows make a letter square: the columns read `bat`, `ate`, `ten` too.

**List every letter square that can be made from the words.** Write the function `wordSquares(words)` (in Python and C: `word_squares`). Each square is its `L` rows from top to bottom. Give the squares in dictionary order of the first row, then of the second row, and so on.
