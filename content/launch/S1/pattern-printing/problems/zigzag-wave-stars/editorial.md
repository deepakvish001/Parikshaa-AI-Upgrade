## Problem

**Joydeep films the crowd wave at a cricket stadium in Cuttack and draws it with `n` stars (1 ≤ n ≤ 1000) in 3 rows. Column `j` has exactly one star: in row 1 when `j % 4 == 2`, in row 3 when `j % 4 == 0`, and in row 2 otherwise. Every other place is a space, and no row ends with a space.**

```text
Input:  5
Output:  *
        * * *
           *
```

This pattern turns the usual picture around. A row is no longer "some spaces, then some stars". Each **column** decides where its star goes, and each row has to collect its own stars from all `n` columns. The hard part is the end of a row: you must stop at the last star of that row, not at column `n`.

## Understand The Problem

**Input.** One whole number `n`. It is already read for you.

- How many lines? Always 3: the top, the middle and the bottom row.
- How many stars? Exactly `n`, one per column.
- Which row gets the star of column `j`? Look at `j % 4`. A remainder of 2 means the top row, a remainder of 0 means the bottom row, and a remainder of 1 or 3 means the middle row.
- Where does a row end? Right after its own last star. For `n = 9` the top row ends at column 6, the middle row at column 9, and the bottom row at column 8.
- Can a row be empty? Yes. For `n = 1` the top row and the bottom row have no star, and for `n = 2` or `n = 3` the bottom row has none. An empty row is printed as an empty line.

**Output.** The 3 rows, top first.

> **Note:** The spaces **before** a star are what move it to the right column. If one is missing, every star after it in that row slides 1 place to the left. Only the spaces after the last star are left out.

## Coming Up With The Solution

Write the columns of `n = 9` with their rows:

| j | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|
| `j % 4` | 1 | 2 | 3 | 0 | 1 | 2 | 3 | 0 | 1 |
| row | 2 | 1 | 2 | 3 | 2 | 1 | 2 | 3 | 2 |

The wave repeats every 4 columns: middle, up, middle, down. So the rule needs only the remainder `j % 4`.

Now print row `r`. Walk the columns `j = 1` to `n`. If the star of column `j` is in row `r`, print `*`, else print a space. That prints every row `n` characters wide, which leaves spaces at the end of rows 1 and 3. To avoid them, find the **last** column whose star is in row `r` first, and walk only up to it.

**Example 1:** `n = 5` gives ` *`, `* * *`, `   *`

Why this example? It is the first sample. It shows one full wave and the start of the next. The top row stops at column 2, the bottom row at column 4.

**Example 2:** `n = 12` gives 3 full waves

Why this example? It is the second sample. Column 12 is in the bottom row, so all 3 rows run almost to the end. It checks that the wave really repeats every 4 columns.

**Example 3:** `n = 1` gives an empty line, `*`, and an empty line

Why this example? Column 1 has remainder 1, so its star is in the middle. Rows 1 and 3 are empty. A program that counts columns from 0 puts this star in the bottom row.

**Example 4:** `n = 9` gives the picture from the statement

Why this example? The 3 rows end at 3 different columns: 6, 9 and 8. If your top row prints spaces up to column 9, you have trailing spaces.

**Observations.**

- The middle row has a star in every odd column, so it is `* * * ...` and ends at the last odd column.
- The top row has stars at columns 2, 6, 10 and so on, 4 apart. The bottom row has them at 4, 8, 12 and so on.
- Column `j` always has its star in exactly one row, so the 3 rows together hold exactly `n` stars.

### Brute force

Draw the whole picture in memory first: 3 rows of `n` spaces. Then walk the columns once and put each star in its row. At the end, cut the spaces off the end of each row and print it.

```text
READ n
grid ← 3 rows of n spaces
FOR j FROM 1 TO n:
    put "*" in column j of the row that j % 4 chooses
FOR r FROM 1 TO 3:
    PRINT row r without its spaces at the end
```

It is correct and simple. But it needs a grid, which is a list of lists, and a string tool to cut spaces. We have met neither yet, so the loop method is the one to learn.

### Optimal

```text
READ n
FOR r FROM 1 TO 3:
    last ← 0
    FOR j FROM 1 TO n:
        IF the star of column j is in row r THEN last ← j
    FOR j FROM 1 TO last:
        IF the star of column j is in row r THEN PRINT "*" ELSE PRINT " "
    PRINT a line break
```

Each row walks the columns 2 times: once to find `last`, once to print.

**A wrong turn: counting columns from 0.** A loop `for j in range(n)` gives `j = 0, 1, ..., n − 1`. The rule is written for columns 1 to `n`, so every remainder is off by one, and every star moves 1 place to the left. For `n = 1` the star lands in the bottom row. Keep `j` from 1 to `n`, or use `j + 1` in the test.

**Another wrong turn: the top and the bottom swapped.** "Remainder 0 means the end of a group" makes some people put that star on top. Then the wave starts downwards. The statement fixes it: remainder 2 is up, remainder 0 is down.

> **Note:** Do not shorten the first loop to `j < n`. Column `n` always holds a star, and that star is always the last one of its row. Missing it shortens that row.

## Writing The Solution

Check these before you submit:

- Does `j` run from 1 to `n`, not from 0?
- Is remainder 2 the top row and remainder 0 the bottom row?
- Do you find `last` for each row before printing it?
- Does the printing loop stop at `last`, so no row ends with a space?
- Do you still print a line break for an empty row?
- For `n = 5`, are the rows ` *`, `* * *` and `   *`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `n = 5`.

[[visual:wave-dry-run]]

| r | columns with a star in row r | last | row printed |
|---|---|---|---|
| 1 | 2 | 2 | ` *` |
| 2 | 1, 3, 5 | 5 | `* * *` |
| 3 | 4 | 4 | `   *` |

Each row prints exactly `last` characters, and the last of them is a star.

**What is the time complexity?** Each of the 3 rows walks the `n` columns 2 times, so the work is about `6n` steps: O(n). For `n = 1000` that is 6000 steps. The brute force is O(n) too, but it keeps `3n` characters in memory.

**What is the space complexity?** O(1) extra for the loop method, which prints as it goes. The brute force grid is O(n).

> **Note:** The judge here ignores spaces at the end of a line, so trailing spaces would not fail. But many judges count them, and the statement asks you not to print them. Making it a habit now saves you later.

**Common mistakes.**

- Columns counted from 0, so every star moves 1 place left.
- Rows 1 and 3 swapped.
- A first loop with `j < n`, which misses column `n`.
- Spaces printed up to column `n` in every row.
- No line at all for an empty row, so the next row moves up.

**Related problems.** `butterfly-wings` builds rows from runs instead of columns. `concentric-number-square` also asks "what goes in cell `(i, j)`?", with a formula per cell. `spiral-number-square` is the hardest formula-per-cell pattern in this set.

**Interview follow-up.** Can you print each row in one walk instead of 2? Yes: keep a counter of spaces you owe. At a space, add 1 to it. At a star, print the owed spaces, then the star, and reset the counter to 0. Spaces at the end are never paid, so they are never printed.

**Let each column `j` choose its row with `j % 4`, find the last star of each row first, and print every row only up to that star.**
