## Problem

**Hariom paints a big X on a square board of `n` rows and `n` columns, where `n` is odd (1 ≤ n ≤ 99). A cell gets a star when it is on either diagonal, and a space otherwise. Print the board, and end each line at its last star.**

```text
Input:  5
Output: *   *
         * *
          *
         * *
        *   *
```

The pyramids and diamonds of this chapter were built from counts: so many spaces, then so many stars. An X does not fit that recipe well, because the stars are not in one block. It is easier to use the other tool from the lesson, the one from the hollow square: **visit every cell `(i, j)` and ask a yes or no question about it**. Here the question is "is this cell on a diagonal?"

## Understand The Problem

**Input.** One line with one odd whole number `n`. The starter has already read it.

**Output.** Exactly `n` lines.

- Which cells are on the first diagonal? The ones where the row equals the column: `j = i`. It runs from the top-left corner to the bottom-right corner.
- Which cells are on the second diagonal? It runs from the top-right corner `(1, n)` to the bottom-left corner `(n, 1)`. When `i` goes up by 1, `j` goes down by 1, so `i + j` stays the same. At the top it is `1 + n`. So the rule is `j = n + 1 - i`.
- Why must `n` be odd? Then the 2 diagonals meet in exactly one middle cell, at row and column `(n + 1) / 2`, and the X has a single centre star.
- Where does a line end? At its last star, the larger of `i` and `n + 1 - i`. The cells after it are spaces, and we do not print them.

> **Note:** The spaces **between** 2 stars on a line are real output. Only the spaces after the last star are left out. In row 1 of `n = 5` you print a star, 3 spaces, and a star.

## Coming Up With The Solution

For each row `i`, work out `other = n + 1 - i`, the column of the second diagonal. The last column to print is the bigger of `i` and `other`. Then run `j` from 1 to that last column. At each `j`, print `*` if `j == i` or `j == other`, else print a space.

**Example 1:** `n = 3` → `* *`, ` *`, `* *`

Why this example? It is the first sample, the smallest X with 2 arms. Row 2 is the centre, where both diagonals land on column 2.

**Example 2:** `n = 7` → the middle row is 3 spaces and 1 star

Why this example? It is the second sample. The rows above the centre end at `other`, and the rows below end at `i`. Both kinds appear.

**Example 3:** `n = 1` → `*`

Why this example? The whole board is 1 cell, and it is on both diagonals at once. The X is a single star.

**Example 4:** `n = 5`, row 4 → ` * *`

Why this example? Here `i = 4` and `other = 2`. The first star is at column 2 and the last at column 4, so the line ends at `i`, not at `other`. A program that always stops at `other` would cut this line short.

| row `i` | `other = n + 1 - i` | stars at columns | last column |
|---|---|---|---|
| 1 | 5 | 1, 5 | 5 |
| 2 | 4 | 2, 4 | 4 |
| 3 | 3 | 3 | 3 |
| 4 | 2 | 2, 4 | 4 |
| 5 | 1 | 1, 5 | 5 |

**Observations.**

- Every row has 2 stars, except the middle row, which has 1. So the X has `2n - 1` stars.
- The picture is the same from top and bottom: row `i` and row `n + 1 - i` print the same line.
- Line lengths go down to `(n + 1) / 2` in the middle and then up again to `n`.

### Brute force

Fill the whole square: for every `j` from 1 to `n`, add `*` if `i == j` or `i + j == n + 1`, else a space. Then cut the spaces off the right end of the row before printing it.

```text
READ n
FOR i FROM 1 TO n:
    row ← ""
    FOR j FROM 1 TO n:
        IF i = j OR i + j = n + 1 THEN row ← row + "*" ELSE row ← row + " "
    print row without its trailing spaces
```

It is right, and it is the most direct reading of the picture. But it builds cells it will throw away, and it needs a "cut the end" step that not every language makes easy.

### Optimal

Stop each row at its last star, so there is nothing to cut.

```text
READ n
FOR i FROM 1 TO n:
    other ← n + 1 - i
    IF i > other THEN last ← i ELSE last ← other
    FOR j FROM 1 TO last:
        IF j = i OR j = other THEN print "*" ELSE print " "
    print a line break
```

**A wrong turn: only one diagonal.** Writing only `j == i` draws a slanted line from top-left to bottom-right. Half of the X is missing. The `||` joins the 2 tests, so a cell is a star when **either** one is true.

**Another wrong turn: `j = n - i`.** It is easy to think "the second diagonal is the reverse of `i`, so `n - i`". But in row 1 that gives column `n - 1`, one place too far left, and in row `n` it gives column 0, which does not exist, so the bottom-left star is lost. Check the corner: row 1 must hit column `n`, so the rule is `n + 1 - i`.

> **Note:** For 1-based rows and columns, the second diagonal is always `j = n + 1 - i`. With 0-based loops it becomes `j = n - 1 - i`. Mixing the 2 styles is the most common off-by-one in this problem.

## Writing The Solution

Check these before you submit:

- Is `other` computed as `n + 1 - i`?
- Is the star test `j == i || j == other`, with `||`, not `&&`?
- Does the inner loop stop at the larger of `i` and `other`?
- Are the inner spaces printed, not skipped?
- Does row 1 for `n = 5` look like `*   *`, with 3 spaces?
- Does the middle row have exactly 1 star?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `n = 3`.

[[visual:x-cross-pattern-dry-run]]

| `i` | `other` | `last` | line |
|---|---|---|---|
| 1 | 3 | 3 | `* *` |
| 2 | 2 | 2 | ` *` |
| 3 | 1 | 3 | `* *` |

Row 2 is the centre: `i` and `other` are both 2, so there is just 1 star. Row 3 ends at `i = 3`, because `other = 1` is smaller.

**What is the time complexity?** Each row visits at most `n` columns, and there are `n` rows, so the work is O(n^2). For `n = 99` that is under 10000 cells.

**What is the space complexity?** O(1) extra: just `n`, `i`, `j`, `other` and `last`. The brute force also uses a row of `n` cells before cutting it.

**Interesting observations.**

- Using `&&` instead of `||` gives a star only where both rules hold, which is the single centre cell. The rest of the board is empty.
- If you print only `j == other`, you get the other slanted line, from top-right to bottom-left.
- The test `i + j == n + 1` is another way to write the second diagonal. It shows that `i + j` is the same on every cell of it.

**Common mistakes.**

- Only one diagonal.
- `n - i` instead of `n + 1 - i`.
- Skipping the spaces between 2 stars.
- Always stopping at `other`, which cuts the lower rows short.
- `&&` instead of `||` in the test.

> **Note:** The judge ignores spaces at the end of a line, so printing the full square with trailing spaces would also be accepted here. We still stop at the last star, because it is good practice and some judges are strict.

**Related problems.** `zero-one-triangle` also decides each cell by a test on `i` and `j`. `star-diamond` is another shape that is the same from top and bottom, built from counts instead.

**Interview follow-up.** How would you add a border to the X, so the board is a hollow square with an X inside? Add 4 more tests to the `||`: `i == 1`, `i == n`, `j == 1` and `j == n`. Now every row ends at column `n`, so `last` is always `n`.

**Visit each cell, print a star when `j == i || j == n + 1 - i`, and stop each line at the larger of `i` and `n + 1 - i`.**
