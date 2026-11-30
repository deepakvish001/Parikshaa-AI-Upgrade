## Problem

**Nilofar draws a number pyramid of `n` rows (1 ≤ n ≤ 9). Row `i` has `n - i` spaces, then the digits 1 up to `i`, then back down to 1, with no spaces between the digits. Row 3 is `12321`.**

```text
Input:  4
Output:    1
          121
         12321
        1234321
```

In the lesson, a number row counted only one way: 1, 2, 3, and stop. Here every row climbs to a peak and comes back down. The shape outside is the centred pyramid you know. The new part is the row itself, which needs 2 counting loops that meet at the peak without printing it twice.

## Understand The Problem

**Input.** One line with `n`. The starter has already read it.

- How many spaces at the start of row `i`? `n - i`. The last row has none.
- What comes after the spaces? The digits 1, 2, ..., `i`, then `i - 1`, ..., 1.
- How many digits does row `i` have? `i` going up and `i - 1` coming down, so `2i - 1` in total. Row 3 has 5 digits.
- Is the peak printed twice? **No.** Row 2 is `121`, not `1221`.
- Why is `n` at most 9? So that every number is one digit. With 10 the row would hold `10`, and the mirror shape would break.
- Are there spaces between the digits? **No.** `12321` is one block of 5 characters.

**Output.** `n` lines, each one row of the pyramid.

> **Note:** Each row has `n - i` spaces and `2i - 1` digits, so it ends at column `n + i - 1`. That is exactly where the star pyramid's rows end. A number pyramid is a star pyramid with digits in place of stars.

## Coming Up With The Solution

Split one row into 3 parts and give each part its own loop. The first loop prints the spaces. The second loop climbs: `d` from 1 to `i`. The third loop falls: `d` from `i - 1` down to 1. A loop can count down just as well as up: start high, test `d >= 1`, and use `d--`.

Why does the fall start at `i - 1`? Because the climb already printed `i`. The peak belongs to the climb only. If the fall also starts at `i`, the peak comes twice.

**Example 1:** `n = 3` → `  1`, ` 121`, `12321`

Why this example? It is the first sample. It is short enough to trace by hand, and row 3 shows the climb `123` and the fall `21` side by side.

**Example 2:** `n = 5` → the last row is `123454321`

Why this example? It is the second sample. The last row has 9 digits and no spaces, which checks that the space loop gives 0 when `i = n`.

**Example 3:** `n = 1` → `1`

Why this example? Row 1 has no fall at all: the loop from `i - 1 = 0` down to 1 does not run even once. A program with one extra space prints ` 1`, and a program that starts the fall at `i` prints `11`.

**Example 4:** `n = 9` → the last row is `12345678987654321`

Why this example? It is the largest input. It shows the 17 digits of the widest row, and that 9 is the last single digit.

| Row i | Spaces | Going up | Coming down | Row |
|---|---|---|---|---|
| 1 | 2 | 1 | (none) | `  1` |
| 2 | 1 | 1 2 | 1 | ` 121` |
| 3 | 0 | 1 2 3 | 2 1 | `12321` |

The table is for `n = 3`.

**Observations.**

- The climb has `i` digits and the fall has `i - 1`. Together that is `2i - 1`, an odd number, so there is always one middle digit.
- Every row reads the same from both ends. That is why it is called a palindrome row.
- The output is tiny: at most 9 rows of at most 17 characters.

### Brute force

Use one loop over the `2i - 1` places of row `i`, with `j` from 1 to `2i - 1`. The digit at place `j` is `i - |i - j|`. At the middle place `j = i` this gives `i`. One place to the left or right gives `i - 1`, and so on, down to 1 at both ends.

```text
READ n
FOR i FROM 1 TO n:
    REPEAT n - i TIMES: PRINT " "
    FOR j FROM 1 TO 2i - 1:
        PRINT i - |i - j| with no line break
    PRINT a line break
```

It is correct, and it uses only one digit loop. But the formula is hard to see at first, it needs the absolute value, and if it has a mistake it is hard to find by looking at the code.

### Optimal

```text
READ n
FOR i FROM 1 TO n:
    REPEAT n - i TIMES: PRINT " "
    FOR d FROM 1 TO i:
        PRINT d with no line break
    FOR d FROM i - 1 DOWN TO 1:
        PRINT d with no line break
    PRINT a line break
```

**A wrong turn: only the climb.** Many first attempts print `1`, `12`, `123`. It looks like a pyramid of numbers, so it is easy to stop there. But the statement asks for the mirror, and every row from 2 onwards is wrong without the fall.

**Another wrong turn: the peak twice.** If the fall is written as `d` from `i` down to 1, row 2 becomes `1221`. Each row is then one digit too long, and the pyramid leans to the right. Count the digits of a row: there must be `2i - 1`, an odd number.

> **Note:** A loop that counts down needs 3 changes at once: start at the high value, keep going while `d >= 1`, and step with `d--`. Writing `d <= 1` or `d++` by mistake gives a loop that runs 0 times or never stops.

## Writing The Solution

Check these before you submit:

- Does row `i` start with exactly `n - i` spaces, using `s < n - i`?
- Does the climb print `d` from 1 to `i`?
- Does the fall start at `i - 1` and stop after 1?
- Are there no spaces between the digits?
- Does row 1 print just `1` after its spaces?
- For `n = 3`, is the last row `12321` with no spaces in front?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `n = 3`.

[[visual:number-pyramid-dry-run]]

| i | Spaces printed | Up loop adds | Down loop adds | Line |
|---|---|---|---|---|
| 1 | 2 | 1 | nothing | `  1` |
| 2 | 1 | 1, 2 | 1 | ` 121` |
| 3 | 0 | 1, 2, 3 | 2, 1 | `12321` |

In row 1 the down loop starts at 0, so its test `d >= 1` is false at once and it adds nothing.

**What is the time complexity?** Row `i` prints `n - i` spaces and `2i - 1` digits, that is `n + i - 1` characters. Over all rows that is O(n^2). With `n` at most 9 it is about 120 characters, so the speed does not matter here; the shape does.

**Interesting observations.**

- Change the climb to start at `i` and go down, and the fall to go up, and you get rows like `32123`: a valley instead of a peak.
- The brute force formula `i - |i - j|` is the "distance from the edge" of a place. The same idea draws many symmetric shapes with one loop.

**Common mistakes.**

- Printing only the climb.
- Starting the fall at `i`, so the peak is doubled.
- `n - i + 1` spaces, which moves the pyramid one column to the right.
- A space after each digit, which makes `1 2 1` instead of `121`.
- Writing `d <= 1` in the down loop: from row 3 on it never runs, and in row 2 it never stops.

> **Note:** Spaces in front of a row are checked by the judge, and spaces at the end are not. So an extra space at the end of a row does no harm, but an extra space at the start is a wrong answer.

**Related problems.** `hollow-pyramid` uses the same `n - i` spaces and `2i - 1` places, but fills them with a border test. `hourglass-stars` puts an upside-down pyramid on top of a normal one. `checkerboard-grid` is a grid where each cell has its own rule.

**Interview follow-up.** How would you print the letter version, `A`, `ABA`, `ABCBA`? Use the same 3 loops, but print the letter at position `d` of the alphabet instead of the digit `d`. In C++ that is `char('A' + d - 1)`.

**Climb from 1 to `i`, fall from `i - 1` to 1, and put exactly `n - i` spaces in front.**
