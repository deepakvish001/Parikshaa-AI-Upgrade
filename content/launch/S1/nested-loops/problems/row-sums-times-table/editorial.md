## Problem

**Pawan's tables chart has `n` rows and `n` columns (1 ≤ n ≤ 2000), and the cell in row `i`, column `j` shows `i × j`. Print `n` lines: the sum of each row, from row 1 to row `n`. Each row sum needs its own reset, and a 64-bit type.**

```text
Input:  3
Output: 6
        12
        18
```

In the last problem, one total grew over the whole grid. Here every row gets its own total, printed as soon as the row is done. The 2 loops look the same, but 2 lines move: the reset and the print both go into the outer loop.

## Understand The Problem

**Input.** 1 whole number `n`, already read for you.

- How many lines do we print? Exactly `n`, one per row, in order from row 1.
- Does each row start at column 1? **Yes.** Every row has all `n` cells. Row 3 of a 5 chart is 3, 6, 9, 12, 15.
- How big can a row sum get? The last row of a 2000 chart is 2000 × (1 + 2 + ... + 2000) = 2000 × 2001000 = 4002000000. A 32-bit `int` stops at 2147483647, so a 64-bit type is needed.
- How big is the output? At most 2000 lines of at most 10 digits each, about 22000 bytes. Small.

**Output.** `n` lines, line `i` holding the sum of row `i`.

> **Note:** A value that "belongs to one row" must be created or reset where a new row begins: at the top of the outer loop, before the inner loop starts.

## Coming Up With The Solution

Picture Pawan with a pencil. He goes to row 1, starts a fresh total at 0, adds every cell, writes the total in the margin, and only then moves to row 2. The fresh start is the reset, the adding is the inner loop, and writing in the margin is the print.

**Example 1:** `3` → `6`, `12`, `18`

Why this example? It is the first sample. Row 2 must give 12, not 6 + 12 = 18. This only works when the row sum goes back to 0 for every row.

**Example 2:** `1` → `1`

Why this example? It is the second sample, the smallest chart. Both loops run once, and the single cell is 1 × 1.

**Example 3:** `5` → `15`, `30`, `45`, `60`, `75`

Why this example? Each row is a multiple of the first row: 15, 2 × 15, 3 × 15, and so on. That pattern leads straight to the shortcut below.

**Example 4:** `2000` → the last line is `4002000000`

Why this example? It is the biggest input. From row 1074 onwards, the row sum passes 2147483647, so an `int` row sum prints wrong numbers for 927 rows.

| Row i | Cells of a 3 chart | Row sum |
|---|---|---|
| 1 | 1, 2, 3 | 6 |
| 2 | 2, 4, 6 | 12 |
| 3 | 3, 6, 9 | 18 |

**Observations.**

- Row `i` is exactly `i` times row 1. The row sums go up in equal steps.
- The inner loop only adds. It never prints and never resets.
- The output has `n` lines, so the print must run `n` times: once per round of the outer loop.

### Brute force

Add up every cell of every row with 2 loops. This is the method the problem asks for, and with at most 4 × 10^6 cells it is fast.

```text
READ n
FOR i FROM 1 TO n:
    rowSum ← 0                         (64-bit, reset for every row)
    FOR j FROM 1 TO n:
        rowSum ← rowSum + i × j
    PRINT rowSum
```

Count the runs of each line. `rowSum ← 0` and `PRINT` run `n` times. The adding line runs `n × n` times.

### Optimal

Use the first observation. Row `i` is `i × 1 + i × 2 + ... + i × n`, which is `i × (1 + 2 + ... + n)`. Work out the bracket once:

```text
S ← n(n + 1) / 2
FOR i FROM 1 TO n:
    PRINT i × S
```

For `3`, `S = 6`, and the rows are 6, 12 and 18. This is O(n) instead of O(n²), and it makes a good check. The code below still uses the 2 loops, because the chapter is about them.

**A wrong turn: one sum for all rows.** If `rowSum` is created once before the outer loop, the first row prints 6 correctly. But row 2 then adds 12 on top of 6 and prints 18, and row 3 prints 36. The output looks like it grows "nicely", which makes the bug easy to miss.

**Another wrong turn: starting `j` at `i`.** Triangle loops from the lesson start the inner loop at `i` or `i + 1`. That is right for pairs, but this chart is a full square. With `j = i`, row 2 loses the cell 2 × 1 and prints 10 instead of 12.

> **Note:** If your output looks like running totals, look for a reset that is missing or sits outside the outer loop. If only the first row is right, look at where the inner loop starts.

## Writing The Solution

Check these before you submit:

- Is `rowSum` a 64-bit type (`long long` in C and C++, `long` in Java)?
- Is `rowSum = 0` inside the outer loop and before the inner loop?
- Does the inner loop run `j` from 1 to `n`?
- Is the print after the inner loop but still inside the outer loop?
- Does `3` print 6, 12 and 18 on 3 lines?

For 2000 lines, building the output first and printing it once is faster in Java and JavaScript. The Java code uses a `StringBuilder` for that.

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `3`.

[[visual:row-sums-dry-run]]

| i | j | i × j | rowSum | Printed |
|---|---|---|---|---|
| 1 | 1, 2, 3 | 1, 2, 3 | 6 | 6 |
| 2 | 1, 2, 3 | 2, 4, 6 | 12 | 12 |
| 3 | 1, 2, 3 | 3, 6, 9 | 18 | 18 |

The program prints `6`, `12` and `18`. Each row starts again at 0.

**What is the time complexity?** The inner line runs `n × n` times, so the time is O(n²). For `n = 2000` that is 4 × 10^6 additions, fast in every language. The shortcut is O(n).

**What is the space complexity?** O(1) for the numbers. The Java and JavaScript versions keep the output text before printing it, which is about 22000 bytes at most.

**Interesting observations.**

- The sum of all the row sums is the total of the whole chart, `S × S`. For `3` that is 6 + 12 + 18 = 36 = 6 × 6.
- Row `i` and column `i` have the same sum, because the cell `i × j` equals `j × i`.

**Common mistakes.**

- `rowSum` created once, before the outer loop, which prints running totals.
- An `int` row sum, which goes wrong for big charts.
- The inner loop starting at `i`, which cuts the row into a triangle.
- The print inside the inner loop, which prints `n × n` lines.

> **Note:** For a problem with many output lines, check the line count first. `n` rows must give `n` lines, no more and no less.

**Related problems.** `grid-product-sum` adds the same kind of grid into 1 grand total. `table-of-n` prints a single times table. `running-total-print` is the running total that this problem must avoid.

**Interview follow-up.** How would you print the column sums instead? The chart is symmetric, so they are the same numbers. If the cells were `i + j` instead, row `i` would be `n × i + n(n + 1) / 2`, and the 2 loops would change only in the line that adds.

**Reset the row sum at the top of the outer loop, add in the inner loop from `j = 1`, print after the inner loop, and use a 64-bit type.**
