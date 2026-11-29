## Problem

**Karim draws the plan of a brass photo frame in Moradabad. Given `r` rows and `c` columns (1 ≤ r, c ≤ 100), print a rectangle where every border cell is `*` and every inside cell is a space. If `r = 1` or `c = 1`, the shape is a full line of stars.**

```text
Input:
4 6

Output:
******
*    *
*    *
******
```

The shapes so far had a count per row: "row `i` has `i` signs". A hollow frame is different. The middle rows have stars, then spaces, then a star again. Counting parts works, but it breaks at the small sizes. A cleaner way is to ask **one question for every cell**: is it on the border?

## Understand The Problem

**Input.** One line with 2 whole numbers `r` and `c`. The starter has already read them.

- How many lines are printed? Exactly `r`.
- How many characters are in each line? Exactly `c`, counting the inside spaces.
- Which cells are stars? Those in the first row, the last row, the first column or the last column.
- Which cells are spaces? All the others, the cells strictly inside.
- Can a line end with a space? **No.** The last cell of a row is in column `c`, which is always on the border.
- What if `r = 1`? The only row is both the top and the bottom, so it is printed **once**, full of stars.
- What if `c = 1`? Every row is a single `*`.

**Output.** `r` lines of `c` characters each.

> **Note:** Here the inside spaces matter, because a star always follows them. Leave them out and the right border moves left. The judge would see `**` where it expects `*    *`.

## Coming Up With The Solution

Use the row/column method, but now at the level of one cell. Number the rows `i` from 1 to `r` and the columns `j` from 1 to `c`. Draw the frame for `r = 4` and `c = 6`, and mark which cells are stars.

| row i | j = 1 | j = 2 to 5 | j = 6 | printed line |
|---|---|---|---|---|
| 1 | star | star | star | `******` |
| 2 | star | space | star | `*    *` |
| 3 | star | space | star | `*    *` |
| 4 | star | star | star | `******` |

A cell is a star when `i == 1` **or** `i == r` **or** `j == 1` **or** `j == c`. Any one of the 4 is enough. So the test joins them with `||`.

**Example 1:** `4 6` → 2 full rows, and 2 rows of `*    *`

Why this example? It is the first sample, and it is the table above. Every part of the test is used: the top, the bottom, the left and the right.

**Example 2:** `1 7` → `*******`

Why this example? With only 1 row, `i == 1` and `i == r` are true together. The test still prints the row once. Code that prints "a top row" and "a bottom row" as 2 steps prints it 2 times.

**Example 3:** `6 1` → 6 lines, each one `*`

Why this example? With only 1 column, `j == 1` and `j == c` are true together. Code that prints "star, `c - 2` spaces, star" gives `**` here, because it prints 2 stars for a 1-wide row.

**Example 4:** `3 3` → `***`, `* *`, `***`

Why this example? It is the smallest frame with an inside: just 1 cell. It is the first input where a filled rectangle and a hollow one look different.

**Observations.**

- The inside has (r - 2) × (c - 2) cells when `r` and `c` are both at least 2. With `r = 2` or `c = 2` the inside is empty.
- The test never uses a count of spaces. That is why it works for every size without special cases.
- The first and last lines are always `c` stars.

### Brute force

Fill the whole box first and fix it later. Make a grid of `r` rows and `c` columns, all stars. Then visit only the inside cells, rows 2 to `r - 1` and columns 2 to `c - 1`, and turn them into spaces. At the end, print the grid row by row.

```text
READ r, c
grid <- r rows of c stars
FOR i FROM 2 TO r - 1:
    FOR j FROM 2 TO c - 1:
        grid[i][j] <- " "
FOR each row of grid:
    PRINT the row
```

It is correct, and the small cases come out right, because the inside loops simply do not run. But it stores the whole grid, which needs lists of lists, and we have not met those yet.

### Optimal

Decide each cell as you reach it, and print it at once.

```text
READ r, c
FOR i FROM 1 TO r:
    FOR j FROM 1 TO c:
        IF i == 1 OR i == r OR j == 1 OR j == c THEN
            PRINT "*" with no line break
        ELSE
            PRINT " " with no line break
    PRINT a line break
```

**A wrong turn: `&&` in the test.** Some learners write `(i == 1 || i == r) && (j == 1 || j == c)`. That reads as "in an edge row **and** in an edge column". Only the 4 corners pass. The output is 4 stars with spaces in between.

**Another wrong turn: 3 separate parts.** Print the top row, then the middle rows as "star, spaces, star", then the bottom row. It looks neat and works for most sizes. But for `r = 1` the row comes out 2 times, and for `c = 1` each middle row is `**`.

> **Note:** When a shape has edges, test the smallest sizes on paper: 1 row, 1 column, and 2 of each. Most mistakes in hollow shapes only show up there.

## Writing The Solution

Check these before you submit:

- Do the loops run `i` from 1 to `r` and `j` from 1 to `c`?
- Is the border test exactly `i == 1 || i == r || j == 1 || j == c`?
- Did you write `||` and not `&&`?
- Do the inside cells print a space, and not nothing?
- Is the line break after the inner loop?
- For `1 4`, do you get exactly 1 line `****`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `r = 4` and `c = 6`.

[[visual:hollow-frame-dry-run]]

| i | why | printed line |
|---|---|---|
| 1 | `i == 1`, every cell passes | `******` |
| 2 | only `j == 1` and `j == c` pass | `*    *` |
| 3 | only `j == 1` and `j == c` pass | `*    *` |
| 4 | `i == r`, every cell passes | `******` |

In rows 2 and 3, the cells in columns 2 to 5 fail all 4 tests, so they print spaces.

**What is the time complexity?** The 2 loops visit every cell once, so the work is O(r × c). For `100 100` that is 10000 cells.

**What is the space complexity?** O(1). Nothing is stored; each cell is printed as soon as it is decided. The brute force keeps the whole grid, which is O(r × c).

**Interesting observations.**

- The border test is a pattern of its own. Change the question and you get new shapes. For example, `i == j` draws a slanted line in a square.
- A thicker frame, 2 cells wide, only changes the test: `i <= 2 || i > r - 2 || j <= 2 || j > c - 2`.
- Counting parts per row is fine for triangles. For shapes with holes, a test per cell is easier to get right.

**Common mistakes.**

- No border test, so the inside is filled with stars.
- `&&` instead of `||`, so only the corners show.
- Skipping the inside cells instead of printing a space for them.
- Separate code for the top and bottom, which breaks for `r = 1`.
- "Star, `c - 2` spaces, star" for every middle row, which breaks for `c = 1`.

> **Note:** If you print nothing for an inside cell, the line is too short and the right border slides left. A hollow cell is still a cell: it must take up 1 place.

**Related problems.** `star-pyramid-tall` uses 2 counts per row instead of a test per cell. `hash-staircase` is the simplest row-count shape, good to compare with this one.

**Interview follow-up.** How would you add a cross through the middle of a square frame, so that the 2 diagonals are also drawn? Add 2 more tests to the same `||` chain: `i == j` and `i + j == c + 1`. The loops stay the same; only the question grows.

**Ask every cell one question, join the 4 edge tests with `||`, and let the same test handle 1 row and 1 column.**
