## Problem

**Print `n` rows (1 ≤ n ≤ 9). Row `i` starts with `n - i` spaces and then shows the digits `i`, `i - 1`, ..., 1 with nothing between them, so all rows end in the same column.**

```text
Input:  4
Output:    1
          21
         321
        4321
```

This problem mixes 2 loop ideas from the module. The first is a row made of 2 inner loops, one after the other: spaces, then items. The second is a loop that counts down. You have used both alone. Here they share one outer loop.

## Understand The Problem

**Input.** One number `n`, already read for you.

- How many rows are there? Exactly `n`. Row 1 is at the top.
- How long is each row? Always `n` characters: `n - i` spaces plus `i` digits. That is why the rows line up on the right.
- Which way do the digits go? Down. Row 3 is `321`, not `123`. Every row ends with the digit 1.
- Are there spaces between the digits? No. `321` is 3 digits written together.
- Why is `n` at most 9? So that every number is a single digit. With 10 the row would hold `10`, which is 2 characters, and the columns would no longer line up.

**Output.** `n` lines.

> **Note:** The judge ignores spaces at the **end** of a line, but not at the **start**. In this problem the spaces at the start are the whole point. A row with 1 space too few is a wrong answer.

## Coming Up With The Solution

Think of one row first, then put it in the outer loop.

1. **The spaces.** Row `i` needs `n - i` of them. Check the 2 ends: row 1 has `n - 1` spaces, and row `n` has 0.
2. **The digits.** A loop from `d = i` down to 1, printing `d` each time.
3. **The line break.** After both inner loops, not inside them.

The outer loop is `i` from 1 to `n`. Both inner loops use `i`, so they change with each row.

**Example 1:** `n = 3` → `  1`, ` 21`, `321`

Why this example? It is the first sample and small enough to count the spaces by hand: 2, 1 and 0. The last row starts at the left edge.

**Example 2:** `n = 5` → `    1` down to `54321`

Why this example? It is the second sample. The spaces go 4, 3, 2, 1, 0, which is `5 - i` for `i` from 1 to 5. Each row ends with `1` in column 5.

**Example 3:** `n = 1` → `1`

Why this example? The space loop runs 0 times, because `n - i = 0`. The digit loop runs once. A space loop that runs 0 times is normal and must not print anything.

**Example 4:** `n = 2` → ` 1`, `21`

Why this example? It is the smallest drawing where both wrong turns below already show. Row 1 needs exactly 1 space, and row 2 must read `21`, not `12`.

| Row i | Spaces (n - i) | Digits | Row for n = 4 |
|---|---|---|---|
| 1 | 3 | 1 | `   1` |
| 2 | 2 | 21 | `  21` |
| 3 | 1 | 321 | ` 321` |
| 4 | 0 | 4321 | `4321` |

**Observations.**

- Spaces plus digits is always `n`. If your space count and digit count do not add up to `n`, the alignment is broken.
- The digit at the right edge is always 1. The digit at the left of the digits is always `i`.
- The whole drawing has `n × n` characters, at most 81. Speed is never a worry here; care is.

### Brute force

Treat each row as `n` cells and decide each cell with one condition. Cell `c` (from 1 to `n`) is a space while `c <= n - i`. After that it holds the digit `n - c + 1`.

```text
READ n
FOR i FROM 1 TO n:
    FOR c FROM 1 TO n:
        IF c <= n - i:
            PRINT " "
        ELSE:
            PRINT n - c + 1
    PRINT newline
```

It is correct, but the formula `n - c + 1` is harder to see than "count down from `i`". It is the grid way from the patterns chapter.

### Optimal

```text
READ n
FOR i FROM 1 TO n:
    REPEAT n - i TIMES:
        PRINT " "
    FOR d FROM i DOWN TO 1:
        PRINT d
    PRINT newline
```

**A wrong turn: the digits count up.** Many staircases in the patterns chapter count up, so the hand writes `for (d = 1; d <= i; d++)` from habit. The spaces are still right, so the shape looks right. But row 3 says `123`. For `n = 2` the last row already prints `12` instead of `21`.

**Another wrong turn: width `n - 1`.** If you think "the last row has 0 spaces, the row above has 1", you may write `n - i - 1` spaces. Now every row starts 1 column too early, and the last row asks for -1 spaces, which a loop quietly treats as 0. For `n = 2` row 1 prints `1` with no space at all.

> **Note:** For a space count, test the formula on the first row **and** the last row before you code it. `n - i` gives `n - 1` and 0. `n - i - 1` gives `n - 2` and -1. The -1 is a sure sign that the formula is off by one.

## Writing The Solution

Check these before you submit:

- Does the outer loop run `i` from 1 to `n`?
- Does the space loop print exactly `n - i` spaces?
- Does the digit loop start at `i` and go **down** to 1?
- Is there nothing printed between the digits?
- Is the newline after both inner loops, once per row?
- Do the samples print `  1`, ` 21`, `321` and the 5-row drawing?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `n = 3`.

[[visual:digit-steps-dry-run]]

| i | spaces printed | digits printed | row |
|---|---|---|---|
| 1 | 2 | 1 | `  1` |
| 2 | 1 | 2, 1 | ` 21` |
| 3 | 0 | 3, 2, 1 | `321` |

Each row has 3 characters, and each row ends with 1.

**What is the time complexity?** Every row prints `n` characters, and there are `n` rows. So it is O(n^2), at most 81 characters. The brute force is O(n^2) too; it only decides each cell in a different way.

**What is the space complexity?** O(1). Java builds the rows in a `StringBuilder`, but that holds at most 90 characters.

**Interesting observations.**

- If you flip the order of the 2 inner loops (digits first, then spaces), the drawing becomes left-aligned. The spaces then go at the end of the line, where the judge ignores them.
- Reading each row from right to left gives `1`, `12`, `123`: the count-up staircase. The same drawing hides both directions.

**Common mistakes.**

- Counting the digits up instead of down.
- Printing `n - i - 1` spaces, or `i` spaces, instead of `n - i`.
- Putting a space between the digits, like `3 2 1`.
- Printing the newline inside the digit loop, so each digit lands on its own line.

> **Note:** When a pattern has 2 inner loops, write the count of each one for row 1 and for row `n` next to the code. If the 2 counts do not add up to the row length on both rows, fix the formula before you run anything.

**Related problems.** `countdown-number-rows` counts down too, but with spaces between the numbers and no right alignment. `hash-staircase` is the plain left-aligned staircase with one inner loop. `floyd-number-triangle` keeps a counter across rows instead of starting each row again.

**Interview follow-up.** How would you allow `n` up to 20? Then rows hold numbers like `12` with 2 digits, and single-character cells no longer line up. One fix is to give every number a fixed width of 2 characters and put 1 space between numbers. The space count then has to be worked out again from that width.

**Each row is `n - i` spaces, then a loop from `i` down to 1, then one newline.**
