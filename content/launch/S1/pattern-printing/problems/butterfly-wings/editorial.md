## Problem

**Tanveer paints a star butterfly on a park gate in Gwalior. For a size `n` (1 ≤ n ≤ 100), print `2n` rows. Row `i` of the top half is `i` stars, `2(n − i)` spaces and `i` stars. The bottom half repeats the top rows in reverse order, so row `n`, which is all stars, appears 2 times in the middle.**

```text
Input:  2
Output: *  *
        ****
        ****
        *  *
```

This is the hardest kind of pattern so far. Each row has 3 parts, and the second half runs backwards. The trick is to make one formula serve both halves.

## Understand The Problem

**Input.** One whole number `n`. It is already read for you.

- How many rows? Exactly `2n`: `n` in the top half and `n` in the bottom half.
- How wide is a row? Always `2n` characters, because `i + 2(n − i) + i = 2n`.
- What is in the middle? Row `n` has no gap, so it is `2n` stars. It is printed 2 times, one under the other.
- What does `n = 1` give? 2 rows of `**`.
- Are there spaces at the end of a row? No. Every row ends with a star, so there is nothing to trim.

**Output.** The `2n` rows, from top to bottom.

> **Note:** The spaces in a butterfly row sit **between** the wings, not at the end. They are part of the picture, and the judge compares them. One space too many or too few is a wrong answer.

## Coming Up With The Solution

Start with a table for `n = 4`. Fill it row by row, then look for a formula in each column.

| row r | i | left stars | spaces | right stars |
|---|---|---|---|---|
| 1 | 1 | 1 | 6 | 1 |
| 2 | 2 | 2 | 4 | 2 |
| 3 | 3 | 3 | 2 | 3 |
| 4 | 4 | 4 | 0 | 4 |
| 5 | 4 | 4 | 0 | 4 |
| 6 | 3 | 3 | 2 | 3 |
| 7 | 2 | 2 | 4 | 2 |
| 8 | 1 | 1 | 6 | 1 |

The stars on each side are just `i`. The spaces start at 6 and fall by 2 each row, so they are `2(n − i)`. The only hard column is `i` itself. It goes up from 1 to `n`, then down from `n` to 1.

Number the rows `r = 1` to `2n`. In the top half, `i = r`. In the bottom half, row `r = n + 1` must give `i = n`, and row `r = 2n` must give `i = 1`. The formula `i = 2n + 1 − r` does both: `2n + 1 − (n + 1) = n` and `2n + 1 − 2n = 1`.

**Example 1:** `n = 2` gives `*  *`, `****`, `****`, `*  *`

Why this example? It is the first sample. It is small enough to check by hand, and it already shows the double middle row.

**Example 2:** `n = 4` gives 8 rows, and the first is `*      *` with 6 spaces

Why this example? It is the second sample. The gap of 6 spaces checks the `2(n − i)` formula, and the 8 rows check the mirror.

**Example 3:** `n = 1` gives `**` and `**`

Why this example? It is the smallest case. The gap is `2(1 − 1) = 0`, so both rows are 2 stars. A program that adds 1 to the gap prints `* *` here.

**Example 4:** `n = 3` gives the picture from the statement

Why this example? Rows 3 and 4 are both `******`. If your rows 4 to 6 read `*    *`, `**  **`, `******`, you printed the top half 2 times instead of mirroring it.

**Observations.**

- Every row has the same width, `2n`, so the butterfly fills a perfect rectangle of characters.
- The picture is symmetric in 2 ways: left to right, and top to bottom.
- The total output is `2n` rows of `2n` characters, at most 200 × 200 = 40000 characters.

### Brute force

Look at every column `c` from 1 to `2n` of every row, and decide on its own what goes there. Column `c` is in the left wing when `c <= i`. It is in the right wing when `c > 2n − i`. Every other column is a space.

```text
READ n
FOR r FROM 1 TO 2n:
    IF r <= n THEN i ← r ELSE i ← 2n + 1 − r
    FOR c FROM 1 TO 2n:
        IF c <= i OR c > 2n − i THEN PRINT "*" ELSE PRINT " "
    PRINT a line break
```

It is correct, and it never counts spaces. But each cell needs a test with 2 parts, and the shape of the row is hidden inside a condition.

### Optimal

Print each row as 3 runs, with one small loop for each run.

```text
READ n
FOR r FROM 1 TO 2n:
    IF r <= n THEN i ← r ELSE i ← 2n + 1 − r
    PRINT "*" i times
    PRINT " " 2(n − i) times
    PRINT "*" i times
    PRINT a line break
```

**A wrong turn: the gap of a pyramid.** A pyramid of width `2n − 1` has an odd middle. It is easy to copy that habit and write `2(n − i) + 1` spaces. Then every row is `2n + 1` wide, and the middle rows become `**** ****` with a hole. The table shows the right gap at row `n`: 0.

**Another wrong turn: 2 copies of the top half.** Running the top loop 2 times prints rows `1, 2, ..., n, 1, 2, ..., n`. The top wing looks fine, but the bottom wing is upside down. The second half must count `i` downwards.

> **Note:** You can also write 2 separate loops: `i` from 1 to `n`, then `i` from `n` down to 1. That is fine too. The single loop with `i = 2n + 1 − r` is shorter, and it keeps the row code in one place.

## Writing The Solution

Check these before you submit:

- Does the outer loop run `2n` times, not `2n − 1`?
- In the bottom half, is `i = 2n + 1 − r`, so that the first bottom row is row `n` again?
- Is the gap `2(n − i)`, with no `+ 1`?
- Does each row end right after its last star?
- For `n = 1`, do you print 2 rows of `**`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `n = 2`.

[[visual:butterfly-dry-run]]

| r | i | gap | row printed |
|---|---|---|---|
| 1 | 1 | 2 | `*  *` |
| 2 | 2 | 0 | `****` |
| 3 | 2 | 0 | `****` |
| 4 | 1 | 2 | `*  *` |

Rows 3 and 4 come from the mirror line: `i = 2 × 2 + 1 − 3 = 2`, and then `i = 5 − 4 = 1`.

**What is the time complexity?** Each of the `2n` rows prints `2n` characters, so the work is O(n^2). With `n = 100` that is 40000 characters, which is tiny. The brute force visits the same O(n^2) cells, with one test per cell.

**What is the space complexity?** O(1) extra if you print as you go. Building one row as a string first uses O(n) for that row.

> **Note:** Both wings come from the same `i`, so they can never get out of step. If the left wing has 3 stars, the right wing has 3 stars too.

**Common mistakes.**

- `2(n − i) + 1` spaces, which makes a hole in the middle rows.
- Printing the top half 2 times instead of mirroring it.
- Printing row `n` only once, which gives `2n − 1` rows. The statement asks for the middle row 2 times.
- A line break after each star instead of after each row.

**Related problems.** `hollow-diamond-outline` mirrors a top half in the same way, but prints its middle row once. `concentric-number-square` is symmetric in 4 ways, and uses `n + 1 − i` for its mirror. `t-cases-print-triangle` is the simple triangle that each wing grows from.

**Interview follow-up.** How would you print the butterfly lying on its side, with one wing on top and one below? Swap the roles of rows and columns. Cell `(r, c)` of the new picture is cell `(c, r)` of the old one, so the same star test works with `r` and `c` swapped.

**Make one formula give `i` for every row, `i = r` on top and `i = 2n + 1 − r` below, and print `i` stars, `2(n − i)` spaces and `i` stars.**
