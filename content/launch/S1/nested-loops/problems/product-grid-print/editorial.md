## Problem

**Bhuvana needs a times-table chart with `n` rows and `m` columns (1 ≤ n, m ≤ 100). The number in row `i` and column `j` is `i × j`. Print the chart, one row per line, with single spaces between the numbers.**

```text
Input:  2 3
Output: 1 2 3
        2 4 6
```

This is the first problem of the nested loops chapter, and it is the cleanest picture of the main rule: for each round of the outer loop, the inner loop runs completely. Here, one outer round is one row, and one inner round is one number in that row.

## Understand The Problem

**Input.** 2 whole numbers `n` and `m`, already read for you. `n` is the count of rows, `m` the count of columns.

- Which number goes where? Row `i`, column `j` holds `i × j`. Row 1 is `1 2 3 ... m`. Row 2 is `2 4 6 ... 2m`.
- How many lines? Exactly `n`, one per row. Not `m`.
- How many numbers per line? Exactly `m`.
- Are the spaces checked? The judge ignores spaces at the end of a line, but a missing space between 2 numbers turns `1 2` into `12`, which is wrong.

**Output.** `n` lines with `m` numbers each.

> **Note:** Rows go down the page and columns go across. In code, the outer loop is the one that changes slowly, so it must be the row. The inner loop changes fast, like the seconds on a clock, so it walks across one row.

## Coming Up With The Solution

Start with a smaller job: print only row 1. That is one loop over `j` from 1 to `m`, printing `1 × j`. Now row 2 is the same loop with `2 × j`. Row 3 uses `3 × j`. The only thing that changes from row to row is the first number. So we wrap the row loop inside a loop over `i`, and print `i × j`.

**Example 1:** `2 3` → `1 2 3` / `2 4 6`

Why this example? It is the first sample. It has more columns than rows, so you can see that each line is one row of length `m = 3`, and that there are `n = 2` lines.

**Example 2:** `3 1` → `1` / `2` / `3`

Why this example? It is the second sample. With 1 column each row has a single number. If you swap the 2 loops, you print 1 row of 3 numbers, `1 2 3`, which is wrong. A square chart like `4 4` can never catch that mistake.

**Example 3:** `1 1` → `1`

Why this example? It is the smallest chart. Both loops run exactly once. It checks that the loops start at 1 and use `<=`, because a loop with `<` would print nothing.

**Example 4:** `2 9` → `1 2 ... 9` / `2 4 ... 18`

Why this example? If the inner loop starts at `j = 0`, each row begins with `0` and stops at `8 × i`. A long row makes that mistake easy to see.

| n m | Lines | Numbers per line | Last number |
|---|---|---|---|
| 2 3 | 2 | 3 | 6 |
| 3 1 | 3 | 1 | 3 |
| 1 1 | 1 | 1 | 1 |
| 2 9 | 2 | 9 | 18 |

**Observations.**

- The last number of the chart is always `n × m`.
- Row `i` goes up in steps of `i`. Column `j` goes down in steps of `j`.
- The inner loop's start, `j = 1`, runs again for every row, so each row starts fresh at column 1.

### Brute force

A child who has not learnt the tables writes them by counting on: row 3 is 3, then 3 more is 6, then 3 more is 9. We can do the same with no multiplication at all.

```text
READ n, m
FOR i FROM 1 TO n:
    value ← 0
    parts ← empty
    REPEAT m TIMES:
        value ← value + i
        add value to parts
    PRINT parts joined by single spaces
```

It gives the same chart, because adding `i` again and again is what `i × j` means. It is a good check, but it keeps a whole row in a list, and lists come in a later chapter.

### Optimal

```text
READ n, m
FOR i FROM 1 TO n:                 (one round = one row)
    FOR j FROM 1 TO m:             (one round = one number)
        IF j > 1 THEN PRINT " "
        PRINT i × j
    PRINT newline                  (after the inner loop: once per row)
```

**A wrong turn: the newline inside the inner loop.** It feels natural to print a number and then a newline. But a line inside the inner loop runs once for every number. The chart then comes out as one long column of `n × m` numbers. Only a chart with `m = 1` would still look right.

**Another wrong turn: swapping `n` and `m`.** Writing `for i in 1..m` outside and `for j in 1..n` inside prints `m` rows of `n` numbers. On a square chart you cannot see the difference, which is why the tests use charts like `3 7`.

> **Note:** Give each loop its own name: `i` for the row and `j` for the column. If the inner loop also used `i`, it would change the row number while the row is still being printed.

## Writing The Solution

Check these before you submit:

- Does the outer loop run `i` from 1 to `n` and the inner loop `j` from 1 to `m`, both with `<=`?
- Is the number `i * j`, not `i * i` or `j * j`?
- Is there a space before every number except the first in a row?
- Is the newline after the inner loop, inside the outer loop?
- Do `2 3` and `3 1` print the 2 sample charts?

[[code-tabs]]

In Java we collect the whole chart in a `StringBuilder` and print it once. Up to 10000 numbers with a separate print each would be slow in Java. In Python we build one row in a string and print it, once per row.

## Testing / Reflection

Let us dry-run the code on the first sample, `2 3`.

[[visual:grid-dry-run]]

| i | j | i × j | Row so far |
|---|---|---|---|
| 1 | 1 | 1 | 1 |
| 1 | 2 | 2 | 1 2 |
| 1 | 3 | 3 | 1 2 3 → printed |
| 2 | 1 | 2 | 2 |
| 2 | 2 | 4 | 2 4 |
| 2 | 3 | 6 | 2 4 6 → printed |

Look at row 2: `j` is back at 1, because the inner loop starts again for every round of the outer loop.

**What is the time complexity?** The inner line runs `m` times for each of the `n` rows, so `n × m` times in all: O(n × m). For the biggest chart that is 10000 numbers, which is instant.

**What is the space complexity?** O(1) besides the output, if you print as you go. Building one row first takes O(m).

**Interesting observations.**

- The chart is symmetric: row `i`, column `j` equals row `j`, column `i`. That is why a square chart hides the swap mistake.
- Every number in row `i` is a multiple of `i`.

**Common mistakes.**

- Rows and columns swapped, so the chart is turned on its side.
- The inner loop from 0, which adds a 0 to every row and drops the last column.
- The newline inside the inner loop, so every number sits on its own line.
- `<` instead of `<=`, so the last row or the last column is missing.

> **Note:** When a test fails, run a chart that is not square, like `2 5`, and count the lines and the numbers per line. The count tells you which loop is wrong.

**Related problems.** `list-all-pairs` keeps the 2 loops but starts the inner loop after `i`, so it visits only pairs with `i < j`. `dice-pair-total` uses the same full grid of pairs, but counts instead of printing.

**Interview follow-up.** How would you print only the part of the chart on and above the diagonal, where `j ≥ i`? Start the inner loop at `j = i` instead of 1. Row `i` then has `m − i + 1` numbers.

**The outer loop picks the row, the inner loop walks across it from column 1 every time, and the newline goes after the inner loop so it runs once per row.**
