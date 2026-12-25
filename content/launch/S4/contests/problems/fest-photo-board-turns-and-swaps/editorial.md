## Problem

**Apply the swaps and clockwise turns and print the board.**

```text
Input   Output
2 3 4   fc
abc     eb
def     da
R 1 2
T
C 1 2
R 1 3
```

Row swap, turn, column swap, row swap: the board goes from `abc`/`def` to `def`/`abc`, then `ad`/`be`/`cf`, then `da`/`eb`/`fc`, then `fc`/`eb`/`da`.

## Understand The Problem

- Numbers in a swap refer to the board as it looks now, after all earlier turns.
- A turn exchanges the number of rows and columns.
- No change creates or destroys a letter.

> **Note:** The work of one change must not depend on the size of the board.

## Coming Up With The Solution

### Example 1: one turn and one swap

Take rows `pq`, `rs`, `tu`. After a clockwise turn the rows are `trp` and `usq`. Swapping columns 1 and 3 gives `prt` and `qsu`. Without moving letters: the column list is the old row list `[0, 1, 2]` read backwards, so columns 1 and 3 are its entries 3 and 1.

**Why this example?** It shows why the backwards flag matters when a position number is turned into a list place.

### Brute force

Do each change on a real grid. A turn builds a new grid of 100000 cells, so 50000 changes are about 5·10^9 steps.

### Optimal

Keep `rows` and `cols`, the stored line shown at each position, a backwards flag for each, and `swapped`. A turn makes the new row list the old column list, and the new column list the old row list with its flag flipped; `swapped` flips too. A swap converts `x` and `y` to list places (from the far end if the list is backwards) and exchanges two entries. At the end read each cell once; if `swapped`, take `board[col][row]`.

## Writing The Solution

Read the input, call `finalBoard`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fest-photo-board-turns-and-swa-run]]

The time complexity is O(q + R · C) and the extra space is O(R · C).

Common mistake: reversing a whole list on every turn. On a board with one row and 100000 columns that is as slow as moving the letters.

**Do not move the data; record how to read it.**
