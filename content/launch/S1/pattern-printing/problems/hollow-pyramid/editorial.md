## Problem

**Rafiq paints a hollow pyramid of `n` rows (1 ≤ n ≤ 100). Row `i` has `n - i` spaces and then `2i - 1` places. Only the first and the last place get a star, except in row `n`, the base, where every place is a star.**

```text
Input:  4
Output:    *
          * *
         *   *
        *******
```

You have already printed a full pyramid: `n - i` spaces and then `2i - 1` stars. This problem keeps the same outer shape but empties the inside. So the second inner loop no longer prints the same character every time. It must decide, place by place, whether to paint.

## Understand The Problem

**Input.** One line with `n`. The starter has already read it.

- How many rows? Exactly `n`.
- How many spaces at the start of row `i`? `n - i`. Row `n` has none, and row 1 has `n - 1`.
- How many places after the spaces? `2i - 1`, the same as the full pyramid. Row 1 has 1 place, row 2 has 3, row 3 has 5.
- Which places get a star? In rows 1 to `n - 1`, only place 1 and place `2i - 1`. In row `n`, all of them.
- What about row 1? It has 1 place. That place is both the first and the last, so the row is **one** star, not 2.
- Are there spaces after the last star? **No.** The last place of every row is a star, so a row ends with `*`.

**Output.** `n` lines that draw the outline.

> **Note:** The leading spaces are part of the answer. The judge ignores spaces at the end of a line, but a missing or extra space at the **start** moves the star and makes the answer wrong.

## Coming Up With The Solution

Build each row in 2 parts, like the full pyramid. Part 1 is the gap on the left: `n - i` spaces. Part 2 is the roof itself: `2i - 1` places. Number the places `k = 1, 2, ..., 2i - 1`.

Now each place asks one question: is it on the border of the shape? The left edge is `k == 1`. The right edge is `k == 2i - 1`. The base is `i == n`. If any of these is true, paint a star. If none is true, the place is inside the roof, so print a space. In code that is `k == 1 || k == 2i - 1 || i == n`, the same "or" idea as the hollow square in the lesson.

**Example 1:** `n = 5` → rows `    *`, `   * *`, `  *   *`, ` *     *`, `*********`

Why this example? It is the first sample. It has 3 hollow rows, and the gap inside grows by 2 each row: 1, 3, 5 spaces.

**Example 2:** `n = 2` → ` *`, `***`

Why this example? It is the second sample. There is no hollow row at all. It shows that the base is full even when it is only row 2.

**Example 3:** `n = 1` → `*`

Why this example? Row 1 is also the base, and the first place is also the last. The test still gives one star, with no spaces before it.

**Example 4:** `n = 3` → `  *`, ` * *`, `*****`

Why this example? It is the smallest outline with a hollow row. A program that fills every place prints ` ***` here, and this input catches it.

| Row i | Spaces n − i | Places 2i − 1 | Stars | Spaces inside |
|---|---|---|---|---|
| 1 | 4 | 1 | 1 | 0 |
| 2 | 3 | 3 | 2 | 1 |
| 3 | 2 | 5 | 2 | 3 |
| 4 | 1 | 7 | 2 | 5 |
| 5 | 0 | 9 | 9 | 0 |

The table is for `n = 5`. In a hollow row, the spaces inside are always `2i - 3`, which is the places minus the 2 edge stars.

**Observations.**

- Spaces plus places in row `i` is `n - i + 2i - 1 = n + i - 1`. So the right edge of row `i` is at column `n + i - 1`.
- The left edge of row `i` is at column `n - i + 1`. The 2 edges move one column outwards each row.
- The output is small: about 15000 characters for `n = 100`.

### Brute force

Think of the picture as a grid with columns 1 to `2n - 1`. Row `i` has its left edge at column `n - i + 1` and its right edge at column `n + i - 1`. Walk the columns from 1 to the right edge. Print a star if the column is an edge, or if this is the last row and the column is past the left edge. Print a space for every other column.

```text
READ n
FOR i FROM 1 TO n:
    left ← n - i + 1
    right ← n + i - 1
    FOR j FROM 1 TO right:
        IF j == left OR j == right OR (i == n AND j >= left) THEN PRINT "*"
        ELSE PRINT " "
    PRINT a line break
```

It is correct. But it needs 2 extra formulas for the edges, and it mixes the left gap and the inside gap into one loop, so it is harder to read and to check.

### Optimal

```text
READ n
FOR i FROM 1 TO n:
    REPEAT n - i TIMES: PRINT " "
    FOR k FROM 1 TO 2i - 1:
        IF k == 1 OR k == 2i - 1 OR i == n THEN PRINT "*"
        ELSE PRINT " "
    PRINT a line break
```

**A wrong turn: forgetting the base.** Many people write only `k == 1 || k == 2i - 1`. The top looks perfect. But the last row becomes `*` then spaces then `*`, so the pyramid has no floor. The base is a separate rule, so it needs its own `|| i == n`.

**Another wrong turn: printing 2 stars per row.** Some write "print a star, print the gap, print a star" for every row. That breaks row 1, which then has 2 stars instead of 1. The place test handles row 1 for free, because there `k == 1` and `k == 2i - 1` are the same place.

> **Note:** Use `||` (or) and not `&&` (and). With `&&`, a place would have to be the first **and** the last **and** in the base at the same time, which almost never happens.

## Writing The Solution

Check these before you submit:

- Does row `i` start with exactly `n - i` spaces?
- Does the place loop run `2i - 1` times?
- Is the test `k == 1 || k == 2i - 1 || i == n`?
- Is row 1 a single star?
- Is the last row `2n - 1` stars?
- For `n = 5`, does row 4 have 5 spaces between its 2 stars?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `n = 5`.

[[visual:hollow-pyramid-dry-run]]

| i | lead | width | Row printed |
|---|---|---|---|
| 1 | 4 | 1 | `    *` |
| 2 | 3 | 3 | `   * *` |
| 3 | 2 | 5 | `  *   *` |
| 4 | 1 | 7 | ` *     *` |
| 5 | 0 | 9 | `*********` |

Only row 5 uses the `i == n` part of the test.

**What is the time complexity?** Row `i` prints `n + i - 1` characters. Over all rows that is about 1.5 × n × n characters, so the time is O(n^2). The space is O(1) if you print as you go.

**Interesting observations.**

- Every hollow shape follows the same plan: walk every cell of the full shape and ask "is it on the border?"
- In row 1 the tests `k == 1` and `k == 2i - 1` point at the same place. So the top needs no special rule; only the base does.

**Common mistakes.**

- No `i == n` in the test, so the base is hollow.
- Filling every place, which gives the full pyramid.
- `n - i + 1` spaces, which moves the whole outline one column to the right.
- `2i + 1` places, which makes every row 2 places too wide.
- Printing 2 stars in row 1.

> **Note:** You never need to print spaces after the last star, and you should not try. The last place of each row is always a star, so the row ends there by itself.

**Related problems.** `checkerboard-grid` also decides every cell with one test, but the test is about parity. `hourglass-stars` uses the same spaces and stars formulas, once going down and once going up.

**Interview follow-up.** How would you draw a hollow diamond? Print this outline without the full base, then the same outline upside down below it. The border test becomes just `k == 1 || k == 2i - 1`, because a diamond has no flat base.

**Keep the pyramid's spaces and places, and paint a place only when `k == 1 || k == 2i - 1 || i == n`.**
