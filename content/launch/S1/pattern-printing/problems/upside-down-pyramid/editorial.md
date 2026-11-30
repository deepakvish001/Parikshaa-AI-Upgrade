## Problem

**Revanna paints a funnel of stars with `n` rows (1 ≤ n ≤ 100). The top row has `2n - 1` stars and starts at the left edge. Each row below starts 1 place further right and has 2 stars fewer. The bottom row has 1 star. Print the funnel.**

```text
Input:  4
Output: *******
         *****
          ***
           *
```

In the lesson you built the pyramid: row `i` had `n - i` spaces and `2i - 1` stars. This funnel is that pyramid upside down. You could copy the pyramid and run the rows backwards, but it is cleaner to find the 2 counts for row `i` straight from the picture. That is the skill this problem trains: **make a table, then read the formula off it**.

## Understand The Problem

**Input.** One line with one whole number `n`. The starter has already read it.

**Output.** Exactly `n` lines.

- How wide is the top row? `2n - 1` stars, with no space before them. For `n = 4` that is 7.
- How does a row differ from the row above? It has 1 more space in front and 2 fewer stars. One star is lost on each side, so the funnel stays centred.
- What is the bottom row? `n - 1` spaces and then 1 star. Its star sits right under the middle of the top row.
- Are the leading spaces needed? **Yes.** They are what shift each row right. Without them the funnel becomes a left-aligned triangle of odd rows.
- Are spaces needed after the stars? **No.** Each line ends at its last star.

> **Note:** The judge ignores spaces at the end of a line, but spaces at the **start** of a line are part of the picture. One missing leading space moves a whole row and makes the answer wrong.

## Coming Up With The Solution

Write the counts for `n = 4` in a table, then look for a pattern in each column.

| row `i` | spaces | stars |
|---|---|---|
| 1 | 0 | 7 |
| 2 | 1 | 5 |
| 3 | 2 | 3 |
| 4 | 3 | 1 |

The spaces start at 0 and grow by 1, so they are **`i - 1`**. The stars start at 7 and fall by 2. A count that falls by 2 has the form 2 × (something that falls by 1) + 1. Here `n - i` falls from 3 to 0, so the stars are **`2 × (n - i) + 1`**. Check: row 1 gives `2 × 3 + 1 = 7`, and row 4 gives `2 × 0 + 1 = 1`.

Now each row is 2 small loops, one after the other: print the spaces, then print the stars, then end the line.

**Example 1:** `n = 3` → `*****`, ` ***`, `  *`

Why this example? It is the first sample. The top row is 5 wide, and each row moves 1 place right.

**Example 2:** `n = 5` → the top row has 9 stars and the bottom row has 4 spaces and 1 star

Why this example? It is the second sample. It checks both formulas at both ends of a bigger funnel.

**Example 3:** `n = 1` → `*`

Why this example? With 1 row, `i - 1 = 0` spaces and `2 × 0 + 1 = 1` star. Many wrong formulas still pass this case, so it is not enough on its own.

**Example 4:** `n = 2` → `***`, ` *`

Why this example? It catches the pyramid's space formula. With `n - i` spaces, row 1 would start with 1 space and row 2 with none, so the funnel leans the wrong way.

**Observations.**

- The spaces in a row plus half of (stars - 1) always make `n - 1`. That is what keeps every row centred under the top row.
- The total number of stars is 1 + 3 + 5 + ... + (2n - 1) = n^2. For `n = 100` that is 10000 stars.
- Row `i` is `(i - 1) + 2 × (n - i) + 1 = 2n - i` characters long, so the lines get shorter by 1 each time.

### Brute force

Think of a box `n` rows tall and `2n - 1` columns wide. Walk every cell. In row `i`, the stars fill columns `i` to `2n - i`. So print `*` if `i ≤ j ≤ 2n - i`, else a space. At the end of the row, drop the spaces on the right.

```text
READ n
FOR i FROM 1 TO n:
    row ← ""
    FOR j FROM 1 TO 2n - 1:
        IF i ≤ j ≤ 2n - i THEN row ← row + "*" ELSE row ← row + " "
    print row without its trailing spaces
```

It is correct, and the column test is a nice second view of the shape. But it visits every cell of the box, including the spaces after the stars, and then has to cut them off again.

### Optimal

Print exactly the characters each row needs.

```text
READ n
FOR i FROM 1 TO n:
    REPEAT i - 1 TIMES: print " "
    REPEAT 2 × (n - i) + 1 TIMES: print "*"
    print a line break
```

**A wrong turn: copying the pyramid's spaces.** The pyramid uses `n - i` spaces. Here that puts 3 spaces before the 7-star row and 0 spaces before the single star. The rows are now right-aligned and lean to the left at the bottom. The funnel's spaces **grow**, so they must be `i - 1`.

**Another wrong turn: `2 × (n - i)` stars.** Leaving out the `+ 1` makes every row 1 star short. Rows now have 6, 4, 2 and 0 stars. The bottom row is empty, and nothing is centred. An odd width always needs the `+ 1`.

> **Note:** Always test a formula at both ends: the first row and the last row. If both match the picture, and the count changes by the same amount each row, the formula is right for every row in between.

## Writing The Solution

Check these before you submit:

- Does row 1 have 0 spaces and `2n - 1` stars?
- Does row `n` have `n - 1` spaces and 1 star?
- Are the spaces printed **before** the stars?
- Is there nothing printed after the last star?
- Does each row end with a line break?
- For `n = 4`, is your last line 3 spaces and 1 star?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `n = 3`.

[[visual:upside-down-pyramid-dry-run]]

| `i` | `i - 1` | `2 × (n - i) + 1` | line |
|---|---|---|---|
| 1 | 0 | 5 | `*****` |
| 2 | 1 | 3 | ` ***` |
| 3 | 2 | 1 | `  *` |

Each line is 1 character shorter than the one above, and the single star of row 3 is under the third star of row 1, the exact middle.

**What is the time complexity?** Row `i` prints `2n - i` characters. Adding them over all rows gives about `1.5 × n^2` characters, so O(n^2). For `n = 100` that is under 15000 characters.

**What is the space complexity?** O(1) extra for the loop version: it prints as it goes. The brute force also uses O(1) extra space for counting, but it builds a row of `2n - 1` cells each time.

**Interesting observations.**

- Put this funnel under a pyramid and you get a diamond. That is the next problem, `star-diamond`.
- The same table trick works for any shape whose counts change by a fixed step: write 3 or 4 rows, find the start and the step, and write `start + step × (i - 1)`.

**Common mistakes.**

- `n - i` spaces, taken from the pyramid.
- `2 × (n - i)` stars, an even count with no middle.
- Printing stars and spaces in the wrong order.
- Starting the loop at `i = 0` but keeping the 1-based formulas.
- Adding a space between the stars, like `* * *`.

> **Note:** If you start your loop at 0 instead of 1, rewrite the formulas for that loop. With `i` from 0 to `n - 1`, the spaces are `i` and the stars are `2 × (n - i) - 1`. Mixing the 2 styles is a common source of off-by-one errors.

**Related problems.** `star-diamond` joins a pyramid and this funnel into one shape. `floyd-number-triangle` keeps the same row frame but prints numbers.

**Interview follow-up.** How would you print a hollow funnel, with stars only on its 2 slanted edges and its full top row? Print the full top row as now. For the other rows, after the spaces, print a star at the first and the last of the `2 × (n - i) + 1` places, and spaces in between.

**Read both counts off a table: row `i` gets `i - 1` spaces and `2 × (n - i) + 1` stars, and check the formula at the first and last row.**
