## Problem

**Ancy lays a floor of `r` rows and `c` columns of tiles (1 ≤ r, c ≤ 200). The tile in row `i` and column `j` is dark `#` when `i + j` is even and light `.` when it is odd. Print the floor plan: `r` lines of `c` characters, with no spaces.**

```text
Input:  3 5
Output: #.#.#
        .#.#.
        #.#.#
```

In the lesson every row of a shape was made of one kind of character, or of spaces and then stars. Here the character changes from cell to cell, and the rule depends on **both** the row and the column. That is the new idea in this problem.

## Understand The Problem

**Input.** One line with `r` and `c`. The starter has already read them.

- What is in each line? Exactly `c` characters, each one `#` or `.`.
- Are there spaces between the tiles? **No.** A row of 5 tiles is `#.#.#`, 5 characters long.
- Which tile is at the top left? Row 1, column 1. The sum is 1 + 1 = 2, which is even, so it is always `#`.
- Is every row the same? **No.** Row 2 starts with `.`, because 2 + 1 = 3 is odd. The rows take turns.
- What if `c = 1`? Then each line is one character, and the column reads `#`, `.`, `#`, ... from the top.

**Output.** `r` lines, each one the tiles of that row from left to right.

> **Note:** Number the rows and columns from 1, exactly as the statement does. The rule "`i + j` even means `#`" only gives `#` at the top left when both counts start at 1.

## Coming Up With The Solution

Think of the floor as a table of cells. A cell has 2 numbers: its row `i` and its column `j`. The outer loop walks over the rows, and the inner loop walks over the cells of one row. For each cell we ask one question and print one character. After the inner loop ends, the row is done, so we print a line break.

The question is about **parity**: is a number even or odd? In code, `x % 2 == 0` means `x` is even. So the test for a cell is `(i + j) % 2 == 0`.

Why does this make a chessboard? Move one cell to the right: `j` grows by 1, so `i + j` grows by 1, and an even sum becomes odd. Move one cell down: `i` grows by 1, and again the parity flips. So 2 tiles that touch side by side or one above the other never match.

**Example 1:** `3 5` → `#.#.#`, `.#.#.`, `#.#.#`

Why this example? It is the first sample. It shows the turn-taking between rows: row 2 starts with `.` and rows 1 and 3 are the same.

**Example 2:** `4 2` → `#.`, `.#`, `#.`, `.#`

Why this example? It is the second sample. With only 2 columns you can see each row is the one above it, flipped.

**Example 3:** `3 1` → `#`, `.`, `#`

Why this example? With one column, the row number decides everything. A program that looks only at `j` prints `#` 3 times and fails here.

**Example 4:** `1 3` → `#.#`

Why this example? It has one row. A program whose loops start at different numbers prints `.#.`, the whole floor flipped. This test catches it at once.

| Cell (i, j) | i + j | Even? | Tile |
|---|---|---|---|
| (1, 1) | 2 | yes | `#` |
| (1, 2) | 3 | no | `.` |
| (2, 1) | 3 | no | `.` |
| (2, 2) | 4 | yes | `#` |

**Observations.**

- Every cell is decided by its own `i` and `j`. Nothing from the cell before is needed.
- Rows 1, 3, 5, ... are all the same, and rows 2, 4, 6, ... are all the same.
- The biggest output is 200 rows of 200 characters plus line breaks, about 40200 bytes. That is small.

### Brute force

You can also make the floor without any sum. Keep the current tile in a variable. After printing a cell, flip it: `#` becomes `.` and `.` becomes `#`. A new row must start with the other tile than the row above, so keep a second variable for the first tile of each row, and flip it after every row.

```text
READ r, c
start ← "#"
REPEAT r TIMES:
    ch ← start
    REPEAT c TIMES:
        PRINT ch with no line break
        flip ch
    PRINT a line break
    flip start
```

It is correct, but there are 2 things to flip, and forgetting the second one gives the same row again and again. It is easy to get the order of the flips wrong too.

### Optimal

```text
READ r, c
FOR i FROM 1 TO r:
    FOR j FROM 1 TO c:
        IF (i + j) % 2 == 0 THEN PRINT "#" with no line break
        ELSE PRINT "." with no line break
    PRINT a line break
```

**A wrong turn: looking only at the column.** It is tempting to write `if j % 2 == 1` and print `#`. Row 1 comes out right, so the first glance at the output looks fine. But every row is now `#.#.#...`, and the floor is just stripes. The row number must be part of the test.

**Another wrong turn: mixing 0 and 1.** Some people write the outer loop as `for (i = 0; i < r; i++)` from habit, and the inner loop from 1. Then the top left sum is 0 + 1 = 1, which is odd, and the whole floor starts with `.`. Both loops must start at the same number.

> **Note:** If you like loops from 0, start **both** from 0. Then `(0 + 0) % 2 == 0`, the top left is still `#`, and the pattern is the same. The trouble is only in mixing.

## Writing The Solution

Check these before you submit:

- Does the outer loop run `r` times and the inner loop `c` times?
- Do both loops start at the same number?
- Is the test `(i + j) % 2 == 0`, using both `i` and `j`?
- Do you print the tiles with no space between them?
- Is the line break after the inner loop, not inside it?
- For `3 5`, does row 2 read `.#.#.`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `3 5`.

[[visual:checkerboard-dry-run]]

| i | sums i + j for j = 1..5 | Row printed |
|---|---|---|
| 1 | 2 3 4 5 6 | `#.#.#` |
| 2 | 3 4 5 6 7 | `.#.#.` |
| 3 | 4 5 6 7 8 | `#.#.#` |

Each row's sums are the row above plus 1, which is why the rows take turns.

**What is the time complexity?** The inner work runs once per cell, so it is O(r × c). With `r = c = 200` that is 40000 cells. The space is O(1) if you print as you go; the Java version keeps the text in a `StringBuilder`, which is O(r × c) but only for speed.

**Interesting observations.**

- The same test with `(i + j) % 3` gives diagonal stripes of 3 kinds. The modulo picks how many kinds of tile there are.
- Swapping the 2 characters in the `if` gives the floor that starts with `.`. That is a different answer here, so the order matters.

**Common mistakes.**

- Looking only at `j`, so all rows are the same.
- Starting one loop at 0 and the other at 1.
- Printing a space after each tile.
- Putting the line break inside the inner loop, so every tile is on its own line.
- Swapping `r` and `c`, which only shows when the floor is not square.

> **Note:** The judge ignores spaces at the very end of a line, but not spaces between tiles. `# . #` is wrong even though it "looks" like a floor.

**Related problems.** `hollow-pyramid` also decides each cell with a test, but the test is about the border of a shape. `palindrome-number-pyramid` prints a different character in each cell too, a digit that rises and then falls.

**Interview follow-up.** How would you print a floor where each dark square is 2 by 2 tiles big? Use `((i - 1) / 2 + (j - 1) / 2) % 2 == 0` with whole-number division. The idea is the same: turn the cell into a number and test its parity.

**One cell, one test: print `#` when `(i + j) % 2 == 0`, and start both loops at the same number.**
