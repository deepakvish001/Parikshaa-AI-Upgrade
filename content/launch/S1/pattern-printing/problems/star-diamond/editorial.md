## Problem

**Simran draws a diamond of stars for a phulkari motif (1 ≤ n ≤ 100). The top half is a centred pyramid of `n` rows. Under it comes an upside-down pyramid of `n - 1` rows. The widest row, `2n - 1` stars, appears only once. Print all `2n - 1` rows.**

```text
Input:  4
Output:    *
          ***
         *****
        *******
         *****
          ***
           *
```

The lesson showed you the pyramid and then the diamond as "a pyramid with an upside-down pyramid under it". This problem asks you to build it yourself and to get the 2 joins right: where the top half ends, and where the bottom half starts. Almost every wrong diamond is right in the shape of each half and wrong at the middle.

## Understand The Problem

**Input.** One line with one whole number `n`. The starter has already read it.

**Output.** Exactly `2n - 1` lines.

- How tall is the diamond? `n` rows on top plus `n - 1` rows below, so `2n - 1` rows. For `n = 4` that is 7.
- How wide is the middle row? `2n - 1` stars, with no space before them. It is the only row that touches the left edge.
- What is the first row? `n - 1` spaces and 1 star. The last row is exactly the same.
- Is the diamond the same top and bottom? **Yes.** Row 1 matches the last row, row 2 matches the one before it, and so on.
- What does `n = 1` give? A single star. The top half has 1 row and the bottom half has 0 rows.

> **Note:** Counting the rows is the fastest check of a diamond. If your output for `n = 4` has 8 lines instead of 7, the widest row is printed twice.

## Coming Up With The Solution

Split the diamond at its widest row. The top half, rows 1 to `n`, is exactly the lesson's pyramid: row `i` has `n - i` spaces and `2i - 1` stars.

The bottom half has the same rows as the top half without its last row, in reverse order. So we do not need new formulas at all. We run a second loop with `i` going **down** from `n - 1` to 1, and print each row with the **same** 2 formulas. Starting at `n - 1`, not `n`, is what keeps the widest row from coming twice.

| line | `i` | spaces `n - i` | stars `2i - 1` |
|---|---|---|---|
| 1 | 1 | 3 | 1 |
| 2 | 2 | 2 | 3 |
| 3 | 3 | 1 | 5 |
| 4 | 4 | 0 | 7 |
| 5 | 3 | 1 | 5 |
| 6 | 2 | 2 | 3 |
| 7 | 1 | 3 | 1 |

**Example 1:** `n = 2` → ` *`, `***`, ` *`

Why this example? It is the first sample. It is the smallest diamond with a real bottom half: just 1 row below the middle.

**Example 2:** `n = 5` → 9 lines, with the middle line of 9 stars

Why this example? It is the second sample. It checks the row count, `2 × 5 - 1 = 9`, and that the bottom half mirrors the top.

**Example 3:** `n = 1` → `*`

Why this example? The bottom loop runs from 0 down to 1, so it runs 0 times. Your code must not print an extra star or an empty line here.

**Example 4:** `n = 3` with the bottom half shifted → its last row has 3 spaces instead of 2

Why this example? It shows the second classic slip. When the bottom half gets 1 space too many, every row below the middle moves right by 1 and the diamond leans.

**Observations.**

- Each line `i` of the top half and the matching line of the bottom half are equal, so the output reads the same from the top and from the bottom.
- In every row, the spaces plus half of (stars - 1) make `n - 1`. That is why all rows share one centre column, column `n`.
- The total number of stars is `n^2 + (n - 1)^2`. For `n = 100` that is 19801.

### Brute force

Look at the whole picture as a square of `2n - 1` by `2n - 1` cells, with the centre at row `n`, column `n`. A cell is inside the diamond when the steps from it to the centre, across plus up or down, are at most `n - 1`. So print `*` if `|r - n| + |c - n| ≤ n - 1`, else a space, and cut the spaces at the right end of each row.

```text
READ n
FOR r FROM 1 TO 2n - 1:
    row ← ""
    FOR c FROM 1 TO 2n - 1:
        IF |r - n| + |c - n| ≤ n - 1 THEN row ← row + "*" ELSE row ← row + " "
    print row without its trailing spaces
```

It is correct, and it is a lovely way to see why a diamond is a diamond. But it visits all `(2n - 1)^2` cells, including the spaces after the stars that it then throws away, and it needs the absolute value, which the 2-loop version never uses.

### Optimal

Two outer loops, one after the other, with the same row body.

```text
READ n
FOR i FROM 1 TO n:
    print n - i spaces, then 2i - 1 stars, then a line break
FOR i FROM n - 1 DOWN TO 1:
    print n - i spaces, then 2i - 1 stars, then a line break
```

**A wrong turn: starting the bottom loop at `n`.** It feels natural to write the second loop as "from `n` down to 1", the exact reverse of the first. But then the widest row is printed by both loops. The output has `2n` lines, and the diamond has a flat middle 2 rows high.

**Another wrong turn: new formulas for the bottom half.** Some people write fresh formulas for the bottom half and get the spaces 1 too big, like `n - i + 1`. Then the bottom half has 1 space too many on every row and slides right. Reusing the top half's formulas with a falling `i` avoids this.

> **Note:** When 2 parts of a pattern mirror each other, write the row body once and change only the direction of the loop. Fewer formulas means fewer places to make an off-by-one error.

## Writing The Solution

Check these before you submit:

- Does the top loop run `i` from 1 to `n`?
- Does the bottom loop start at `n - 1`, not at `n`?
- Do both loops use `n - i` spaces and `2i - 1` stars?
- Are the spaces printed before the stars, with nothing after the last star?
- For `n = 4`, do you get exactly 7 lines?
- For `n = 1`, do you get just `*`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `n = 2`.

[[visual:star-diamond-dry-run]]

| loop | `i` | spaces | stars | line |
|---|---|---|---|---|
| top | 1 | 1 | 1 | ` *` |
| top | 2 | 0 | 3 | `***` |
| bottom | 1 | 1 | 1 | ` *` |

The bottom loop starts at `i = 1`, which is `n - 1`, so the 3-star row is printed only once.

**What is the time complexity?** The program prints every row once. A row is at most `2n - 1` characters, and there are `2n - 1` rows, so the work is O(n^2). For `n = 100` the output is under 30000 characters.

**What is the space complexity?** O(1) extra for the 2-loop version: just `n`, `i` and the loop counters. The brute force also needs only a row at a time, but it builds `(2n - 1)^2` cells in total.

**Interesting observations.**

- The middle row is the only row with no leading space. Every other row starts with at least 1 space.
- The diamond is 2 problems glued together: the pyramid on top and `upside-down-pyramid` below, sharing one widest row.

**Common mistakes.**

- Printing the widest row twice.
- Shifting the bottom half by 1 space.
- Forgetting the leading spaces, which turns the diamond into a left-leaning arrow.
- Using `2i` stars, which gives even rows with no middle star.
- Printing a space between the stars.

> **Note:** For any pattern made of 2 halves, test the smallest input where both halves exist, here `n = 2`. It shows a doubled middle row or a shifted half at once, in only 3 lines.

**Related problems.** `upside-down-pyramid` is the bottom half on its own. `x-cross-pattern` is another shape that is the same top and bottom, but it is drawn with a test on the position instead of counts.

**Interview follow-up.** How would you print a hollow diamond, with stars only on its border? Keep both loops and the spaces. In each row, print a star at the first and the last of its `2i - 1` places, and spaces in between. The single-star rows at the top and bottom stay as they are.

**Print the pyramid with `i` going up to `n`, then the same rows with `i` going down from `n - 1`, so the widest row appears only once.**
