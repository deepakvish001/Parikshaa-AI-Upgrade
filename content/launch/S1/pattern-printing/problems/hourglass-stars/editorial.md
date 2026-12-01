## Problem

**Baldev wants a sand timer of stars (1 ≤ n ≤ 100). The top half is an upside-down pyramid of `n` rows, from `2n - 1` stars down to a waist of 1 star. The bottom half is a pyramid of `n - 1` rows that grows back to `2n - 1` stars. The waist is printed once.**

```text
Input:  3
Output: *****
         ***
          *
         ***
        *****
```

You know the pyramid and the upside-down pyramid as separate shapes. This problem glues them together. The only hard part is the join: both halves "want" the single-star row, but it must appear once.

## Understand The Problem

**Input.** One line with `n`. The starter has already read it.

- How many rows does the timer have? `n` in the top half and `n - 1` in the bottom half, so `2n - 1`.
- What is row `i` of the top half? `i - 1` spaces and then `2(n - i) + 1` stars. Row 1 has no spaces and `2n - 1` stars; row `n` has `n - 1` spaces and 1 star.
- What is row `i` of the bottom half, for `i` from 2 to `n`? `n - i` spaces and `2i - 1` stars. These are the usual pyramid formulas.
- Why does the bottom start at row 2? Because the pyramid's row 1 is the single star, and the top half already printed it.
- What if `n = 1`? The top half is one star and the bottom half has 0 rows. The timer is just `*`.

**Output.** `2n - 1` lines that draw the timer.

> **Note:** Each star row of the timer is centred on the same column, column `n`. That is why the spaces grow by 1 while the stars shrink by 2 in the top half, and the other way round in the bottom half.

## Coming Up With The Solution

Write 2 outer loops, one after the other. The first loop prints the top half. The second loop prints the bottom half. Each outer loop holds 2 inner loops, one for the spaces and one for the stars, exactly like a pyramid row.

How do we get the top formulas? Row 1 must have `2n - 1` stars and every next row 2 fewer. So row `i` has `2n - 1 - 2(i - 1)` stars, which is `2(n - i) + 1`. The spaces start at 0 and grow by 1, so row `i` has `i - 1` spaces. Check row `n`: `2(n - n) + 1 = 1` star and `n - 1` spaces. That is the waist.

**Example 1:** `n = 3` → `*****`, ` ***`, `  *`, ` ***`, `*****`

Why this example? It is the first sample. It shows 3 top rows and only 2 bottom rows, so you can see the waist is not repeated.

**Example 2:** `n = 2` → `***`, ` *`, `***`

Why this example? It is the second sample. The bottom half is a single row, and it has 0 spaces in front.

**Example 3:** `n = 1` → `*`

Why this example? The bottom loop from 2 to 1 runs 0 times, and the timer is one star. A program that starts the bottom at 1 prints 2 stars on 2 lines.

**Example 4:** `n = 5` → 9 rows, from 9 stars to 1 and back to 9

Why this example? It has 4 bottom rows. A program with one space too many in the bottom half moves all 4 of them one column to the right, and the timer looks bent.

| Half | i | Spaces | Stars |
|---|---|---|---|
| top | 1 | 0 | 5 |
| top | 2 | 1 | 3 |
| top | 3 | 2 | 1 |
| bottom | 2 | 1 | 3 |
| bottom | 3 | 0 | 5 |

The table is for `n = 3`. Read it from the waist outwards: the rows above and below the waist match in pairs.

**Observations.**

- Spaces plus stars in a top row is `i - 1 + 2(n - i) + 1 = 2n - i`. The right end of the row moves one column left each row.
- The bottom half is the top half read upwards, without the waist.
- The biggest output is 199 rows with at most 199 stars each, under 30000 characters.

### Brute force

Use one loop over all `2n - 1` rows, with `r` from 1 to `2n - 1`. Row `r` is `d = |r - n|` rows away from the waist. Think of a grid `2n - 1` columns wide. A column `j` holds a star when `|j - n| <= d`, that is, when it is at most `d` columns away from the middle column. Print the columns from 1 up to the last star, `n + d`.

```text
READ n
FOR r FROM 1 TO 2n - 1:
    d ← |r - n|
    FOR j FROM 1 TO n + d:
        IF |j - n| <= d THEN PRINT "*" ELSE PRINT " "
    PRINT a line break
```

It is correct and it has only one outer loop, so the waist is printed once by itself. But 2 absolute values hide the shape, and it is hard to say which row is the waist just by reading the code.

### Optimal

```text
READ n
FOR i FROM 1 TO n:
    REPEAT i - 1 TIMES: PRINT " "
    REPEAT 2(n - i) + 1 TIMES: PRINT "*"
    PRINT a line break
FOR i FROM 2 TO n:
    REPEAT n - i TIMES: PRINT " "
    REPEAT 2i - 1 TIMES: PRINT "*"
    PRINT a line break
```

**A wrong turn: the waist twice.** It is natural to copy the pyramid code as it is, with `i` from 1, under the top half. Then the single star appears on 2 rows in a row, and the timer has `2n` rows. The fix is one character: start the second loop at 2.

**Another wrong turn: shifting the bottom half.** If the bottom half uses `s <= n - i` in its space loop, each bottom row gets `n - i + 1` spaces. The stars are the right count, but they sit one column to the right, so the timer is bent. Leading spaces are checked by the judge, so this is a wrong answer.

> **Note:** When a shape is built from 2 halves, ask "which half owns the middle row?" Give the middle to exactly one half, and start or stop the other loop one step early.

## Writing The Solution

Check these before you submit:

- Does the top loop run `i` from 1 to `n` with `i - 1` spaces?
- Does top row `i` print `2(n - i) + 1` stars, so the first row has `2n - 1`?
- Does the bottom loop start at `i = 2`?
- Does bottom row `i` print `n - i` spaces and `2i - 1` stars?
- Is the total `2n - 1` lines?
- For `n = 3`, is the middle line `  *`, with 2 spaces in front?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `n = 3`.

[[visual:hourglass-dry-run]]

| Loop | i | lead | stars | Line |
|---|---|---|---|---|
| top | 1 | 0 | 5 | `*****` |
| top | 2 | 1 | 3 | ` ***` |
| top | 3 | 2 | 1 | `  *` |
| bottom | 2 | 1 | 3 | ` ***` |
| bottom | 3 | 0 | 5 | `*****` |

The bottom loop never has `i = 1`, so the single star appears only once.

**What is the time complexity?** The timer has `2n - 1` rows and each row has at most `2n - 1` characters, so the work is O(n^2). For `n = 100` that is under 30000 characters. The space is O(1) if you print as you go.

**Interesting observations.**

- Swap the order: print the pyramid rows first, `i` from 1 to `n`, and then the upside-down rows from `i = 2`. You get a diamond. The same 4 formulas build both shapes.
- The brute force idea `|r - n|` measures how far a row is from the middle. It turns any shape that is the same above and below the middle into one loop.

**Common mistakes.**

- Starting the bottom loop at 1, so the waist is doubled.
- `n - i + 1` spaces in the bottom half, so it leans right.
- `2(n - i) - 1` stars in the top half, which gives -1 stars at the waist and no waist at all.
- Writing `i` spaces in the top half instead of `i - 1`, so even the first row is pushed right.
- Forgetting the line break after the star loop.

> **Note:** Test `n = 1` by hand. Many shape bugs hide when `n` is big but show at once when one half is empty.

**Related problems.** `hollow-pyramid` uses the bottom half's formulas, but paints only the border. `palindrome-number-pyramid` also builds each row from parts that go one way and then the other.

**Interview follow-up.** How would you print a hollow sand timer, with stars only on the edges and the full top and bottom rows? Keep both loops, and inside the star part print a star only at the first place, the last place, or in the very first and very last rows of the timer.

**Give the waist to the top half, and start the bottom loop at `i = 2`, so the timer has exactly `2n - 1` rows.**
