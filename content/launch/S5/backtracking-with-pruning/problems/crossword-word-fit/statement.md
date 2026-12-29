Place each given word into one slot of a crossword grid so that crossing words agree.

The grid has `rows` lines and `cols` columns. A `-` cell needs a letter. A `+` cell is a wall and stays `+`.

A **slot** is a run of `-` cells, across in a row or down in a column, that cannot be made longer: just before and after it is a wall or the edge. Only runs of **2 or more** are slots; a single `-` between walls in a row is only part of a down slot.

There are exactly as many words as slots. Each word goes into exactly one slot, read left to right or top to bottom. Crossing slots share a cell, and both words need the same letter there.

**Print the filled grid.** The tests have exactly one way to fill it.

Write a recursive function `fillSlot(i)` (in Python and C: `fill_slot`):

- slots `0` to `i - 1` already hold words;
- try the unused words of the right length in slot `i`, check every letter against the grid, write the word, and call `fillSlot(i + 1)`;
- if that fails, take the word back out, clearing **only** the cells this word wrote, and try the next;
- return `true` when every slot is filled.

Fill the longest slots first. The grid is at most `8 × 8` with at most `8` words, so recursion is at most `9` calls deep.
