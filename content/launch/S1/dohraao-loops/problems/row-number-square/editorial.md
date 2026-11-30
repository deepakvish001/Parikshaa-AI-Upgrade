## Problem

**Mr. Hazarika's drill square has `n` rows and `n` columns of students (1 ≤ n ≤ 100). Print chart 1, where every row is `1 2 … n`. Then print 1 empty line. Then print chart 2, where row `i` is the number `i` written `n` times. Numbers in a row are separated by single spaces.**

```text
Input:  3
Output: 1 2 3
        1 2 3
        1 2 3

        1 1 1
        2 2 2
        3 3 3
```

This problem mixes two loop ideas: nested loops for a grid, and the choice of **which** loop variable to print. The 2 charts have the same loops. The only change is `j` or `i` in the print.

## Understand The Problem

**Input.** One whole number `n`, already read for you.

- What is in chart 1? Each student holds their **column** number. Going along a row, the column goes 1, 2, …, n. So every row is the same: `1 2 … n`.
- What is in chart 2? Each student holds their **row** number. In row `i`, every student holds `i`. So row 1 is all 1s, row 2 is all 2s, and so on.
- What goes between the charts? Exactly 1 empty line. Without it, the 2 charts run together into `2n` rows.
- What about `n = 1`? Chart 1 is `1`, then the empty line, then chart 2 is `1`. Both charts are the same, but the empty line still has to be there.
- How big is the output? For `n = 100`, each chart has 100 rows of 100 numbers: about 58,000 characters in all. That is small.

**Output.** `n` lines, 1 empty line, `n` more lines.

> **Note:** In a grid, the outer loop variable `i` is the row and the inner loop variable `j` is the column. Say this out loud before you write the print: "in chart 1 the cell shows its column, so I print `j`".

## Coming Up With The Solution

Both charts are a grid of `n` rows and `n` columns. So both use the same pair of loops:

- an outer loop `i = 1 … n` for the rows,
- an inner loop `j = 1 … n` for the columns,
- a new line after the inner loop ends.

In chart 1 the cell prints `j`. In chart 2 the cell prints `i`. Between the 2 loops we print one empty line.

To get single spaces, print a space after a number only when `j < n`. The last number of a row has no space after it.

**Example 1:** `n = 3`

Why this example? It is the first sample. Chart 1 is 3 rows of `1 2 3`, and chart 2 is `1 1 1`, `2 2 2`, `3 3 3`. Swapping `i` and `j` gives the 2 charts in the wrong order, and a small `n` makes that easy to see.

**Example 2:** `n = 4`

Why this example? It is the second sample. Each chart has 4 rows of 4 numbers. A count mistake in the inner loop (for example `j < n` with `j` starting at 1) gives only 3 numbers per row, and it shows here.

**Example 3:** `n = 1`

Why this example? It is the smallest input. Both charts are just `1`. Swapping them changes nothing, but forgetting the empty line still gives a wrong output: `1` and `1` on 2 lines instead of 3.

**Example 4:** `n = 100`

Why this example? It is the biggest input. The numbers now have 1, 2 or 3 digits. The rows are not lined up in neat columns, and that is fine: only single spaces are asked for.

| Cell (i, j) | Chart 1 prints | Chart 2 prints |
|---|---|---|
| (1, 1) | 1 | 1 |
| (1, 3) | 3 | 1 |
| (2, 1) | 1 | 2 |
| (3, 2) | 2 | 3 |

**Observations.**

- The 2 charts are flips of each other: chart 2 is chart 1 turned on its side.
- The loops do not change between the charts. Only the printed variable changes.
- The empty line is printed once, outside both loops.

### Brute force

Build the whole picture as one big piece of text. For each chart, look at every cell `(i, j)`, decide which number goes there, and add it. At the end, print the text in one go.

```text
text ← empty
FOR chart IN 1, 2:
    FOR i FROM 1 TO n:
        FOR j FROM 1 TO n:
            IF chart = 1: add j to text
            ELSE: add i to text
            IF j ≠ n: add a space
        add a new line
    IF chart = 1: add an empty line
PRINT text
```

It is correct, but it asks "which chart is this?" in every single cell. It also keeps the whole output in memory.

### Optimal

```text
READ n
FOR i FROM 1 TO n:
    FOR j FROM 1 TO n:
        PRINT j, and a space if j < n
    PRINT a new line
PRINT an empty line
FOR i FROM 1 TO n:
    FOR j FROM 1 TO n:
        PRINT i, and a space if j < n
    PRINT a new line
```

**A wrong turn: printing `i` in chart 1.** It is easy to think "row 1 shows 1s". But in chart 1 every student holds their column number. With `i` in the first loop and `j` in the second, the 2 charts come out in the wrong order. Every `n` above 1 is then wrong.

**Another wrong turn: no empty line.** The program prints `2n` rows with no gap. Each row is right, but the shape of the output is not. The judge compares line by line, so the line after chart 1 does not match.

> **Note:** The judge ignores spaces at the end of a line and empty lines at the very end. It does **not** ignore an empty line in the middle. That line is part of the answer.

## Writing The Solution

Check these before you submit:

- Does chart 1 print `j` and chart 2 print `i`?
- Do both inner loops run exactly `n` times (`j = 1` with `j <= n`)?
- Is the new line printed after the inner loop, not inside it?
- Is there exactly 1 empty line between the charts?
- Do the numbers have single spaces between them?
- Does `n = 1` print `1`, an empty line, and `1`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample.

[[visual:charts-dry-run]]

| Line | What is printed | From |
|---|---|---|
| 1 | 1 2 3 | chart 1, i = 1 |
| 2 | 1 2 3 | chart 1, i = 2 |
| 3 | 1 2 3 | chart 1, i = 3 |
| 4 | (empty) | between the charts |
| 5 | 1 1 1 | chart 2, i = 1 |
| 6 | 2 2 2 | chart 2, i = 2 |
| 7 | 3 3 3 | chart 2, i = 3 |

That is `2n + 1` lines for `n = 3`: 7 lines.

**What is the time complexity?** O(n²). Each chart prints n × n numbers, so there are 2 × n × n print steps: 20,000 for `n = 100`. That is instant. The brute force does the same number of steps.

**What is the space complexity?** O(1) for the optimal code: just `i`, `j` and `n`. The brute force keeps the whole output, which is O(n²).

**Interesting observations.**

- The output always has `2n + 1` lines. Counting lines is a quick check of a pattern program.
- Chart 1 needs a loop over `i` even though `i` is never printed. The outer loop still has to run `n` times to make `n` rows.

**Common mistakes.**

- Swapping `i` and `j` in the print.
- Forgetting the empty line, or printing it inside a loop so there are many.
- Printing the new line inside the inner loop, so each number ends up on its own line.
- Running the inner loop `n − 1` or `n + 1` times.

> **Note:** For any pattern, test `n = 1` and count the lines of your output. A missing or extra line shows up at once.

**Related problems.** `product-grid-print` prints `i × j` in each cell of a grid. `checkerboard-grid` decides each cell from `i + j`. `concentric-number-square` picks each cell's number from its distance to the border.

**Interview follow-up.** What if chart 2 had to show `i × j` and chart 1 had to show `i + j`? The loops stay exactly the same. Only the printed expression changes. Most grid patterns are this same double loop with a different formula for one cell.

**Use the same double loop for both charts, print `j` in chart 1 and `i` in chart 2, and put exactly 1 empty line between them.**
