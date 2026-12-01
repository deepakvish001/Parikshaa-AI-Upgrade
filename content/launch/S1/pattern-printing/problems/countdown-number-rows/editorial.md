## Problem

**Nilofer's science club in Nellore writes a countdown chart. Given `n` (1 ≤ n ≤ 100), print `n` rows. Row `i` counts down from `n` to `i`, with exactly 1 space between 2 numbers. So the first row is `n` down to 1, and the last row is just `n`.**

```text
Input:  4
Output: 4 3 2 1
        4 3 2
        4 3
        4
```

This is a number pattern, and 2 things are new. The inner loop now counts **down**. And the numbers need spaces between them, but never at the start of a row. The row/column method still does the main work: find where each row starts and where it stops.

## Understand The Problem

**Input.** One line with one whole number `n`. The starter has already read it.

- How many rows are there? Exactly `n`.
- Where does row `i` start? Always at `n`. Every row begins with the same number.
- Where does row `i` stop? At `i`. Row 1 stops at 1, row `n` stops at `n`.
- How many numbers does row `i` have? From `n` down to `i`, that is `n - i + 1` numbers.
- Is there a space before the first number? **No.** Only between 2 numbers.
- What if `n = 1`? Then there is one row, and it is just `1`.

**Output.** `n` lines, from top to bottom. The first line is the longest one.

> **Note:** This shape is a staircase upside down: the first row is the longest. But the numbers inside a row are **not** the row number. Row 3 of `n = 4` is `4 3`, not `3 3`.

## Coming Up With The Solution

Draw the chart for `n = 5` and fill the table. For each row, write where it starts, where it stops and how many numbers it has.

| row i | starts at | stops at | count |
|---|---|---|---|
| 1 | 5 | 1 | 5 |
| 2 | 5 | 2 | 4 |
| 3 | 5 | 3 | 3 |
| 4 | 5 | 4 | 2 |
| 5 | 5 | 5 | 1 |

The start never changes: it is `n`. The stop is `i`. The count is `n - i + 1`. Test it on row 1: 5 - 1 + 1 = 5. On row 5: 5 - 5 + 1 = 1. Both match.

So the inner loop is a loop that walks down: `k` starts at `n`, and it goes on while `k >= i`, with `k--`.

**Example 1:** `n = 4` → `4 3 2 1`, `4 3 2`, `4 3`, `4`

Why this example? It is the first sample. Each row is one number shorter than the row above, and the number that drops out is always the smallest one.

**Example 2:** `n = 1` → `1`

Why this example? It is the smallest input. The inner loop runs once, with `k = 1`. A loop that stops one step early, with `k > i`, prints an empty line here.

**Example 3:** `n = 10` → row 1 is `10 9 8 7 6 5 4 3 2 1`, and the last row is `10`

Why this example? It is the second sample. The start now has 2 digits, so one row mixes numbers of 2 digits and of 1 digit. That is fine: we print each number as it is.

**Example 4:** `n = 3` → `3 2 1`, `3 2`, `3`

Why this example? It catches the order mistake. A loop that counts up prints `1 2 3` on row 1. The numbers are the same, but the judge compares the text, so the order matters.

**Observations.**

- The first number of every row is `n`. That fact makes the space rule easy.
- The total count of numbers is n + (n - 1) + ... + 1 = n × (n + 1) / 2.
- Row `i` ends at `i`, so the last numbers of the rows, read top to bottom, are 1, 2, 3, ... up to `n`.

### Brute force

For each row, collect the numbers first, and print them later. Make a list, put `n`, `n - 1`, ..., `i` into it, then join the list with single spaces and print the result.

```text
READ n
FOR i FROM 1 TO n:
    numbers <- empty list
    k <- n
    WHILE k >= i:
        add k to numbers
        k <- k - 1
    PRINT numbers joined by " "
```

It is correct, and joining with a space puts the spaces exactly between numbers. But it needs a list and a join, and we have not met lists yet. It also keeps a whole row in memory before printing it.

### Optimal

Print each number at once. The only care is the space. Print it **before** a number, but not before the first one. The first number of every row is `n`, so the test is simply `k < n`.

```text
READ n
FOR i FROM 1 TO n:
    FOR k FROM n DOWN TO i:
        IF k < n THEN PRINT " "
        PRINT k
    PRINT a line break
```

**A wrong turn: space after every number.** The quick way is to print `k` and then a space. Then every row ends with a space. This judge ignores that, but some judges do not, so we avoid it.

**A worse wrong turn: space before every number.** Printing `" " + k` each time puts a space at the start of every row. A space at the start is real content, so every line is wrong.

**Another wrong turn: `k > i`.** It looks almost the same as `k >= i`. But now row `i` stops at `i + 1`. Row 1 misses the `1`, and the last row is empty.

> **Note:** When a loop walks down, check its 3 parts together: start at `n`, test `k >= i`, step `k--`. If you write `k++` by mistake, `k` grows forever and the loop never stops.

## Writing The Solution

Check these before you submit:

- Does the outer loop run `i` from 1 to `n`?
- Does the inner loop start at `k = n` and step with `k--`?
- Is the test `k >= i`, so that the row ends exactly at `i`?
- Is the space printed before `k`, and only when `k < n`?
- Is the line break after the inner loop?
- For `n = 4`, is row 1 `4 3 2 1` and row 4 just `4`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `n = 4`.

[[visual:countdown-rows-dry-run]]

| i | k runs over | printed line |
|---|---|---|
| 1 | 4, 3, 2, 1 | `4 3 2 1` |
| 2 | 4, 3, 2 | `4 3 2` |
| 3 | 4, 3 | `4 3` |
| 4 | 4 | `4` |

In every row, the first `k` is 4, so no space comes before it. Every later `k` is less than 4 and gets a space first.

**What is the time complexity?** Row `i` prints `n - i + 1` numbers. In all that is n × (n + 1) / 2 numbers, so the work is O(n^2). For `n = 100` that is 5050 numbers.

**What is the space complexity?** O(1). The loop prints each number at once. The brute force keeps a list of up to `n` numbers, so it uses O(n).

**Interesting observations.**

- The "space before, but not before the first" trick works for any row. Here it is simple, because the first value is always `n`.
- Swap what the loop prints and you get new charts. Print `i` instead of `k`, and row `i` repeats the same number.
- A loop that counts down is the same as one that counts up, read from the other end.

**Common mistakes.**

- Counting up from `i` to `n`, so the order is reversed.
- `k > i`, so each row stops one number early.
- A space before every number, so each row starts with a space.
- `k++` in a loop that should go down.
- Printing `i` in the inner loop, when it should print `k`.

> **Note:** For `n = 100` the first row starts with a number of 3 digits. The judge does not care about the width of a number, only about the text. So print each number as it is, with no extra padding.

**Related problems.** `hash-staircase` has rows that grow from 1 to `n`; here the rows shrink. `alphabet-staircase` uses the same frame but prints letters.

**Interview follow-up.** How would you print the chart from the bottom up, so the first line is just `n` and the last line is the full countdown? Only the outer loop changes: run `i` from `n` down to 1. The inner loop and the space rule stay the same.

**Count `k` down from `n` while `k >= i`, print a space only when `k < n`, and end each row with one line break.**
