## Problem

**Chairs in a row have the numbers 1 to `n` (1 ≤ n ≤ 10^5). Every chair whose number is a multiple of 3 holds a sound box. Print the numbers of all the other chairs on one line, in increasing order, separated by single spaces.**

```text
Input:  7
Output: 1 2 4 5 7
```

Most rounds of this loop do the normal job: print the chair number. Some rounds must be skipped. That is the job of `continue`.

## Understand The Problem

**Input.** One whole number `n`, already read by the starter.

- Which numbers are skipped? 3, 6, 9, 12 and so on: the numbers with `i % 3 == 0`.
- Is chair 1 ever skipped? **No.** The remainder of 1 divided by 3 is 1, not 0. So the output always starts with 1 and is never empty.
- Can `n` itself be skipped? **Yes**, when `n` is a multiple of 3. For `n = 3` the output is `1 2`.
- How many numbers do we print? About two thirds of `n`: out of every 3 chairs, 2 are printed.

**Output.** One line. The numbers come in increasing order, with exactly one space between two numbers.

> **Note:** "Multiple of 3" means the remainder of division by 3 is 0. The test is `i % 3 == 0`. Do not mix it up with `i % 3 == 1` or with `i / 3`.

## Coming Up With The Solution

Loop `i` from 1 to `n`. At the top of the body, put a **guard**: if `i % 3 == 0`, then `continue`. The rest of the body runs only for chairs that are not skipped, and it prints `i`. In a `for` loop, `continue` jumps to the update `i++`, so the loop moves on to the next chair.

There is one small detail: the spaces. We want a space **between** two numbers, not before the first one. A flag `first`, set to true before the loop, tells us if anything has been printed yet. Print a space before a number only when `first` is false.

**Example 1:** `7` → `1 2 4 5 7`

Why this example? It is the first sample. The loop skips 3 and 6 with `continue` and prints the other 5 chairs. Chair 7 is the last one, and it is printed because the remainder of 7 divided by 3 is 1.

**Example 2:** `3` → `1 2`

Why this example? It is the second sample. The last chair, 3, is skipped. So the line ends with 2, not with `n`. Code that always prints `n` at the end would be wrong here.

**Example 3:** `1` → `1`

Why this example? It is the smallest input. The loop runs 1 round, prints 1, and ends. No space is printed at all.

**Example 4:** `9` → `1 2 4 5 7 8`

Why this example? It has 3 skips: 3, 6 and 9. It catches the 2 most common bugs. Using `break` instead of `continue` prints only `1 2`. Turning the test around prints `3 6 9`.

| n | Skipped | Printed | How many |
|---|---|---|---|
| 1 | none | 1 | 1 |
| 3 | 3 | 1 2 | 2 |
| 7 | 3, 6 | 1 2 4 5 7 | 5 |
| 9 | 3, 6, 9 | 1 2 4 5 7 8 | 6 |

**Observations.**

- In a `for` loop, `continue` never skips the update. That is why it is safe here.
- The guard keeps the body flat: the skip case is handled in 2 lines, and the normal case needs no `else`.
- The count of printed numbers is `n - n / 3`, because `n / 3` of the numbers from 1 to `n` are multiples of 3.

### Brute force

Do not use `%` at all. Keep a counter `c` that counts 1, 2, 3 and then starts again at 1. When `c` is 3, the chair is a multiple of 3, so do not print it.

```text
READ n
c ← 0
FOR i FROM 1 TO n:
    c ← c + 1
    IF c = 3 THEN
        c ← 0
    ELSE
        PRINT i
```

It is the most literal reading of "every third chair". It works, but you must keep `c` and `i` in step by hand, and an `else` has to hold the normal case.

### Optimal

```text
READ n
first ← true
FOR i FROM 1 TO n:
    IF i MOD 3 = 0 THEN CONTINUE
    IF NOT first THEN PRINT " "
    PRINT i
    first ← false
PRINT newline
```

**A wrong turn: `continue` in a `while` loop.** Write the same idea with `while`, and put `i++` at the end of the body. At `i = 3`, `continue` jumps back to the test and skips `i++`. Now `i` stays 3 forever, so the loop never ends and the judge says Time Limit Exceeded. In a `while` loop, the update must come **before** the `continue`. A `for` loop does this for you.

**Another wrong turn: `break` instead of `continue`.** They look alike, but `break` ends the whole loop. At chair 3 the loop stops, and the output is just `1 2` for every `n` of 3 or more.

> **Note:** Say it aloud before you type it: `continue` means "skip this chair", and `break` means "stop the whole row".

## Writing The Solution

Check these before you submit:

- Does the loop run from 1 to `n`, with `<=`?
- Is the guard `i % 3 == 0`, followed by `continue`?
- If you use `while`, does `i++` come before the `continue`?
- Is there exactly one space between two numbers?
- Does the line end with a newline after the loop?
- Does `7` print `1 2 4 5 7`, and does `3` print `1 2`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `7`.

[[visual:skip-three-dry-run]]

| i | i % 3 | What happens | Line so far |
|---|---|---|---|
| 1 | 1 | print | 1 |
| 2 | 2 | print | 1 2 |
| 3 | 0 | `continue` | 1 2 |
| 4 | 1 | print | 1 2 4 |
| 5 | 2 | print | 1 2 4 5 |
| 6 | 0 | `continue` | 1 2 4 5 |
| 7 | 1 | print | 1 2 4 5 7 |

**What is the time complexity?** O(n): the loop runs `n` rounds, and each round does a fixed amount of work. For `n = 10^5` the output has 66667 numbers, and that is still fast.

**What is the space complexity?** O(1) for the C and C++ code: they print as they go. The Java code builds the line in a `StringBuilder`, and the Python code collects the numbers and prints them with one `join`, so those two keep the output in memory.

**Interesting observations.**

- Chair 1 is never skipped, so the test "print a space when `i > 1`" also works here. The flag `first` is the safer habit, because it keeps working if the skip rule changes.
- `continue` is not a must. An `if (i % 3 != 0)` around the print does the same job. `continue` shines when the normal part of the body is long.

**Common mistakes.**

- Turning the test around, so only 3, 6, 9 and so on are printed.
- Writing `break` in place of `continue`, so the row stops at chair 3.
- In a `while` loop, putting `continue` before `i++`, so the loop never ends.
- Looping with `i < n`, so chair `n` is missed when it is not a multiple of 3.

> **Note:** For a skip loop, always test an `n` that is a multiple of 3 and one that is not. The two lines end in different ways.

**Related problems.** `first-negative-position` uses `break` to stop at the first match: compare how the 2 keywords end a round. `pin-three-tries` uses a `do-while` loop, the third tool of this chapter.

**Interview follow-up.** Can you print the same line with no `%` and only about `n / 3` rounds? Jump in steps of 3: for `k = 0, 3, 6, ...` print `k + 1` and `k + 2`, but only the ones that are at most `n`.

**Guard each round with `if (i % 3 == 0) continue;` in a `for` loop, so the update still runs, and print the other numbers with one space between them.**
