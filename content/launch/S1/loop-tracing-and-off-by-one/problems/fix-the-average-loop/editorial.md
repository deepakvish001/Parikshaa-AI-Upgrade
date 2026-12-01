## Problem

**The starter reads `n` and then `n` marks, and should print their average with exactly 2 decimals. It runs, but it has 2 bugs. Find both and fix them.**

```text
Input:  5
        72 85 64 90 57
Output: 73.60
```

This problem is not about writing a new program. It is about reading a program that already exists, running it by hand, and finding the exact line where it goes wrong. That is the skill of this chapter: a trace table turns "the answer is wrong" into "round 5 never runs".

## Understand The Problem

**Input.** Line 1 has `n`. Line 2 has `n` marks. The starter has already read `n`, and its loop is meant to read the marks.

- Can `n` be 1? **Yes.** Then the average is that one mark, like `67.00`.
- Can a mark be 0? **Yes.** A mark of 0 still counts: it pulls the average down.
- Is the average always a whole number? **No.** 368 / 5 is 73.6, so it is printed as `73.60`.
- How big can the total be? At most 10^5 × 100 = 10^7, which fits in an `int`.

**Output.** 1 number with exactly 2 digits after the point.

**Process.** Add all `n` marks into `total`. Divide `total` by `n` as a decimal. Print with 2 decimals.

> **Note:** The statement tells you there are exactly 2 bugs. When you find the first one, do not stop. A program with one bug fixed can still give a wrong answer on most tests.

## Coming Up With The Solution

The starter's main part (the C++ tab looks like this):

```text
total = 0
for (i = 1; i < n; i++)
    read mark; total = total + mark
average = total / n        // total and n are both int
print average with 2 decimals
```

Let us trace it on the first sample, `n` = 5.

| i | i < 5? | mark read | total |
|---|---|---|---|
| 1 | yes | 72 | 72 |
| 2 | yes | 85 | 157 |
| 3 | yes | 64 | 221 |
| 4 | yes | 90 | 311 |
| 5 | no: stop | none | 311 |

The trace shows **bug 1**. The loop starts at 1 and stops when `i` reaches 5, so it runs only 4 rounds. The mark 57 is never read. A loop from 1 that should run `n` rounds needs `i <= n`. A loop from 0 would need `i < n`. The starter mixes the two.

Now the division. `311 / 5` with 2 `int` values gives 62, not 62.2. Only then is 62 stored in the `double`, as 62.0. That is **bug 2**: the decimal part is gone before the `double` ever sees it. So the program prints `62.00`, the number Shobha ma'am saw on the board.

**Example 1:** `5` / `72 85 64 90 57` → `73.60`

Why this example? It shows both bugs at once. The total should be 368, and the average 73.6. The starter loses 57 and the 0.6.

**Example 2:** `4` / `88 92 79 100` → `89.75`

Why this example? It tells the 2 bugs apart. With only the loop fixed you get `89.00`. With only the division fixed you get 259 / 4 = `64.75`. Each half-fix fails in its own way.

**Example 3:** `1` / `67` → `67.00`

Why this example? It is the smallest case. The starter's loop runs 0 rounds, because `1 < 1` is false. The total stays 0, and it prints `0.00`.

**Example 4:** `3` / `50 50 50` → `50.00`

Why this example? Here the whole-number division does no harm, because 150 / 3 is exactly 50. A test like this hides bug 2. That is why you need tests with a decimal average too.

### Brute force

A different way avoids decimals completely. Keep all marks in a list, add them, and round with whole numbers, the way you round on paper:

```text
hundredths ← (2 × total × 100 + n) div (2 × n)
PRINT hundredths div 100, ".", hundredths mod 100 (2 digits)
```

For 368 and 5: (73600 + 5) div 10 = 7360, so the answer is 73.60. It is slower to write but good for checking, because it uses no `double` at all.

### Optimal

Fix the 2 lines and keep everything else:

```text
FOR i FROM 1 TO n (both included): total ← total + mark
average ← total / n as a decimal
PRINT average with 2 decimals
```

In C, C++ and Java the loop becomes `i <= n` and the division becomes `(double) total / n`. In Python, `range(1, n)` becomes `range(1, n + 1)` and `//` becomes `/`. In JavaScript, the loop becomes `i <= n` and `Math.floor` goes away.

**A wrong turn: `(double) (total / n)`.** This looks like a cast, but the brackets make the `int` division happen first. 311 / 5 is already 62 when the cast runs. Cast `total`, not the result.

**Another wrong turn: dividing by `n - 1`.** If you see that the loop reads `n - 1` marks, you may be tempted to divide by `n - 1` to match. Now the average is of the wrong marks. Fix the loop, not the divisor.

> **Note:** Change one thing, run the samples, then change the next. If you change 3 lines at once and the answer is still wrong, you will not know which change was the bad one.

## Writing The Solution

Check these before you submit:

- Does the loop run exactly `n` rounds? Count them for `n` = 1 and `n` = 2.
- Is the cast on `total`, before the division?
- Is the output printed with exactly 2 decimals, like `67.00`, not `67`?
- Did you remove any debug print you added while tracing?

[[code-tabs]]

The tabs show the fixed program. Each fixed line has a comment, so you can compare it with the starter.

## Testing / Reflection

Let us dry-run the fixed code on the first sample.

[[visual:average-fix-dry-run]]

| i | mark | total after |
|---|---|---|
| 1 | 72 | 72 |
| 2 | 85 | 157 |
| 3 | 64 | 221 |
| 4 | 90 | 311 |
| 5 | 57 | 368 |

Now round 5 runs, because `5 <= 5` is true. Then 368 / 5 = 73.6, printed as 73.60.

**What is the time complexity?** O(n): one round per mark. For 10^5 marks this is fast in every language.

**What is the space complexity?** O(1) for the fixed program, because each mark is added and forgotten. The brute keeps a list, so it is O(n).

**Interesting observations.**

- The starter's `n` = 1 case shows bug 1 in the plainest way: 0 rounds, total 0.
- Bug 2 hides whenever `total` is a multiple of `n`. Bug 1 hides only when the last mark is 0, because then the lost mark adds nothing. Good tests break both hiding places.
- The tests avoid exact ties like 0.125, where languages may round to different answers.

**Common mistakes.**

- Fixing only one bug and stopping.
- Writing `(double)(total / n)`, which casts too late.
- Changing the start to `i = 0` and keeping `i <= n`, which now reads `n + 1` values.
- Printing with `cout << average` and no fixed format, so `73.6` appears instead of `73.60`.

> **Note:** In the debug step, print `i` and `total` to the error stream in each round. The judge reads only the normal output, so the extra lines do no harm, but delete them before you submit.

**Related problems.** `inclusive-day-span` is the same fence-post idea: counting from `a` to `b` needs `b - a + 1` rounds. `snail-climb-days` asks you to trace a loop day by day and find the exact last day without a loop.

**Interview follow-up.** How would you test this program if you could not see the code? Pick inputs that each break one hiding place: `n` = 1, a decimal average, a last mark that is not 0, and a large `n`. This is how testers find bugs without reading a single line.

**A loop that starts at 1 and must run `n` rounds needs `i <= n`, and an average needs a decimal division before the result is stored.**
