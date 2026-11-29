## Problem

**Kavin from Kanchipuram draws temple steps in his notebook. Given `n` (1 ≤ n ≤ 100), print `n` rows of the sign `#`. Row `i` has exactly `i` signs. Every row starts at the left edge, with no spaces.**

```text
Input:  4
Output: #
        ##
        ###
        ####
```

This is the first problem of the chapter, and it is the plainest use of the row/column method. The outer loop picks a row. The inner loop prints what that row needs. Learn the habit here, on an easy shape, and the harder shapes later will feel the same.

## Understand The Problem

**Input.** One line with one whole number `n`. The starter has already read it.

- How many rows are there? Exactly `n`, one per step.
- How many signs are in row `i`? Exactly `i`. Row 1 has 1, row `n` has `n`.
- Is there a space before the first sign? **No.** Every row starts at the left edge.
- Are there spaces between the signs? **No.** Row 3 is `###`.
- Which row comes first? Row 1, the shortest one. The longest row is at the bottom.
- What if `n = 1`? Then the whole drawing is one `#`.

**Output.** `n` lines, from top to bottom. Line `i` has `i` signs and then a line break.

> **Note:** The judge compares your output line by line. A missing line break joins 2 rows into one long row. That is a wrong answer, even when the count of signs is right.

## Coming Up With The Solution

Use the 4 steps from the lesson. Draw the shape for a small `n`. Count what each row holds. Write the count as a formula of `i`. Then turn the formula into loops.

Draw it for `n = 5` and fill the table:

| row i | spaces | signs | formula for signs |
|---|---|---|---|
| 1 | 0 | 1 | i |
| 2 | 0 | 2 | i |
| 3 | 0 | 3 | i |
| 4 | 0 | 4 | i |
| 5 | 0 | 5 | i |

No row has spaces, so a row has only one part: the signs. Their count is `i`. Test the formula on the first row (1) and on the last row (5). Both match.

**Example 1:** `n = 4` → `#`, `##`, `###`, `####`

Why this example? It is the first sample. It shows the shape growing by one sign per row, with the short row on top.

**Example 2:** `n = 1` → `#`

Why this example? It is the smallest input. The outer loop runs once and the inner loop runs once. A loop that starts at 0 prints an empty line here instead.

**Example 3:** `n = 2` → `#`, `##`

Why this example? It is tiny, but it already catches 2 mistakes. If the rows come in reverse, the first line is `##`. If row `i` gets `i + 1` signs, the first line is `##` as well.

**Example 4:** `n = 100` → 100 rows, and the last one has 100 signs

Why this example? It is the largest input. The output has 1 + 2 + ... + 100 = 5050 signs. That is still small, so simple printing is fast enough.

**Observations.**

- Row `i` depends only on `i`, never on `n`. The value `n` only says when to stop.
- Each row has exactly 1 sign more than the row above. So the shape is a staircase, not a pyramid.
- There are `n` lines, and the number of signs is n × (n + 1) / 2.

### Brute force

Think of the drawing as a full box of `n` rows and `n` columns. For every cell, ask one question: "is column `c` at most `i`?" If yes, the cell holds `#`. If not, it holds a space. At the end of each row, cut off the spaces on the right, because they must not be printed.

```text
READ n
FOR i FROM 1 TO n:
    line <- ""
    FOR c FROM 1 TO n:
        IF c <= i THEN add "#" to line ELSE add " " to line
    remove the spaces at the right end of line
    PRINT line
```

It is correct, and the "check every cell" idea works for any shape. But it looks at all n × n cells, even when a row needs only a few. It also needs the extra step of cutting off spaces.

### Optimal

Print only what the row needs. The count is `i`, so the inner loop runs `i` times.

```text
READ n
FOR i FROM 1 TO n:
    FOR j FROM 1 TO i:
        PRINT "#" with no line break
    PRINT a line break
```

**A wrong turn: starting the rows at 0.** Many loops in code start at 0. So it is tempting to write `for (i = 0; i < n; i++)` and keep `j <= i`. Then row 0 prints no sign at all, and the first line is empty. The last row has only `n - 1` signs. The formula `i` was made for rows numbered from 1, so the loop must also start at 1.

**Another wrong turn: counting down.** `for (i = n; i >= 1; i--)` prints the longest row first. The steps then go down, not up. Only `n = 1` looks right.

> **Note:** The line break goes after the inner loop, once per row. Put it inside the inner loop and every `#` lands on its own line.

## Writing The Solution

Check these before you submit:

- Does the outer loop run `i` from 1 to `n`?
- Does the inner loop run `j` from 1 to `i`, with `j <= i`?
- Is the sign exactly `#`, and not `*` or `=`?
- Is there no space before the signs or between them?
- Is the line break after the inner loop, and not inside it?
- For `n = 4`, do you get 4 lines with 10 signs in all?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `n = 4`.

[[visual:hash-staircase-dry-run]]

| i | j runs over | printed line |
|---|---|---|
| 1 | 1 | `#` |
| 2 | 1, 2 | `##` |
| 3 | 1, 2, 3 | `###` |
| 4 | 1, 2, 3, 4 | `####` |

Each row stops when `j` passes `i`. Then the line break moves the output to the next row.

**What is the time complexity?** The inner loop runs 1 + 2 + ... + n = n × (n + 1) / 2 times in all. So the work is O(n^2). For `n = 100` that is 5050 signs, printed in a blink.

**What is the space complexity?** O(1). The code prints each sign as soon as it decides on it. The brute force builds a line of `n` cells first, so it uses O(n).

**Interesting observations.**

- The output size grows like `n^2`. That is why `n` stops at 100 here. Big shapes quickly make big outputs.
- Change the formula and you get a new shape. With `n - i + 1` signs per row, the staircase turns upside down.
- The same frame prints letters or numbers. Only the thing inside the inner loop changes.

**Common mistakes.**

- `j <= i + 1`, so every row has one sign too many.
- Rows counted from 0, so the first line is empty.
- Rows counted down, so the drawing is upside down.
- The line break inside the inner loop.
- A space printed after each `#`, which puts spaces between the signs.

> **Note:** This judge ignores a space after the last sign of a row, but do not lean on that. Print exactly the signs the formula gives, and nothing after them.

**Related problems.** `alphabet-staircase` keeps this shape but prints letters instead of one sign. `t-cases-print-triangle` prints the same kind of triangle once for each of many test cases.

**Interview follow-up.** What if every step is 2 rows tall? Then the drawing has 2 × n rows, and step `i` prints the row of `i` signs 2 times. Keep the inner loop as it is, and wrap it in a small loop that runs 2 times. The formula for one row does not change at all.

**Print row `i` with exactly `i` signs, start the rows at 1, and put the line break after the inner loop.**
