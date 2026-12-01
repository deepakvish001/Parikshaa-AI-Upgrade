Every Sunday the hostel notice board has a small crossword made by Ananya, the mess secretary. This week she drew the empty grid and wrote the list of answers under it, but she forgot to say which answer goes where. Help her fill the grid.

The grid has `rows` lines and `cols` columns. A cell marked `-` is empty and must get a letter. A cell marked `+` is a wall and stays `+`.

A **slot** is a run of `-` cells, side by side in one row (across) or one below the other in one column (down), that cannot be made longer: the cells just before and just after it are walls or outside the grid. Only runs of **2 or more** cells are slots. A single `-` cell between two walls in a row is not an across slot; it is part of a down slot.

There are exactly as many words as slots. Each word goes into exactly one slot and each slot gets exactly one word, read from left to right or from top to bottom. When two slots cross, they share a cell, and both words must have the same letter there.

**Print the filled grid.** The puzzles in the tests have exactly one way to fill the grid, so the answer is unique.

Write a recursive function `fillSlot(i)` (in Python and C: `fill_slot`):

- slots `0` to `i - 1` already hold their words;
- it tries the unused words of the right length in slot `i`, checks every letter against the letters already in the grid, writes the word, and calls `fillSlot(i + 1)`;
- if that call fails, it takes the word back out, clearing **only** the cells this word wrote, and tries the next word;
- it returns `true` when every slot is filled.

Fill the longest slots first. The grid is at most `8 × 8` and there are at most `8` words, so the recursion is at most `9` calls deep.
