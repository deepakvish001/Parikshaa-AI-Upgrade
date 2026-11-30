## Problem

**Read `n` marks (1 ≤ n ≤ 10^5, each mark from 0 to 100) and print their average with exactly 2 decimals. The tests never put the exact average half way between 2 answers.**

```text
Input:  3
        78 85 90
Output: 84.33
```

This joins 2 skills: a for loop that reads and adds `n` values, and the decimal division from the casting chapter. Each one is easy alone. The bugs live where they meet.

## Understand The Problem

**Input.** Line 1 has `n`, the number of students. Line 2 has the `n` marks. The starter reads `n` only. Reading the marks is the job of your loop.

- Can `n` be 1? **Yes.** Then the average is that one mark, like `57.00`.
- Can a mark be 0? **Yes.** A 0 still counts as a student, so it still counts in `n`.
- How big can the total get? At most 10^5 × 100 = 10^7. That fits in an `int`.
- Is the average always a whole number? **No.** For `78 85 90` it is 253 / 3 = 84.333…

**Output.** One line with the average, rounded to 2 decimals, and always 2 digits after the point: `100.00`, `99.50`, `84.33`.

**Process.** Add all `n` marks in a loop. Divide the total by `n` as a decimal. Print with 2 decimals.

> **Note:** A rounding tie is a value like 70.125, exactly half way between 70.12 and 70.13. Different languages may round such a value in different directions. The validator checks with whole numbers that `total × 1000 / n` is never a whole number ending in 5, so a tie never appears in the tests.

## Coming Up With The Solution

Let us work out a few averages by hand.

**Example 1:** `3` and `78 85 90` → `84.33`

Why this example? It is the first sample. The total is 253, and 253 / 3 = 84.333… With 2 decimals that is 84.33. In whole-number division 253 / 3 is 84, and printing that as a decimal gives 84.00. So this example catches the integer division at once.

**Example 2:** `4` and `56 71 90 64` → `70.25`

Why this example? It is the second sample. The total is 281, and 281 / 4 = 70.25 exactly. Here the average has a fraction that is not a repeating one. If you divide by `n − 1 = 3`, you get 93.67, far from the truth.

**Example 3:** `1` and `57` → `57.00`

Why this example? With one student the average is the mark itself, but it must still be printed with 2 decimals. It also shows why dividing by `n − 1` is dangerous: here `n − 1` is 0.

**Example 4:** `2` and `1 0` → `0.50`

Why this example? It is tiny, but it catches 3 bugs. Integer division prints 0.00. Dividing by `n − 1` prints 1.00. And a total that starts with the first mark and then adds it again in the loop gets 2, so it prints 1.00 too.

**Observations.**

- The loop runs exactly `n` times, once per mark. `for (i = 1; i <= n; i++)` reads mark 1 to mark `n`.
- The total must start at 0, before the loop, and must not be reset inside it.
- The division must be a decimal one. In C, C++ and Java, make one side a `double` first: `(double) total / n`.

### Brute force

A careful way that never uses a decimal number at all: work in hundredths. The average times 100, rounded, is `(total × 200 + n) / (2n)` in whole-number division. Then print the part before the point, a point, and the last 2 digits.

```text
total ← sum of the n marks
h ← (total × 200 + n) / (2 × n)        (whole-number division)
PRINT h / 100, ".", h % 100 with 2 digits
```

For `253` and `3`: (50600 + 3) / 6 = 8433, so `84.33`. This is not slower, but it is a fully different method. If it agrees with the decimal one on every test, the rounding is right.

### Optimal

```text
READ n
total ← 0
FOR i FROM 1 TO n:
    READ m
    total ← total + m
avg ← total / n            (as a decimal)
PRINT avg with 2 decimals
```

One pass over the marks, `n` rounds. Then one division and one formatted print.

**A wrong turn: `double avg = total / n;`** It looks like a decimal, but both sides of `/` are `int`, so the division is done first in whole numbers. 253 / 3 becomes 84, and only then is it turned into 84.0. You print 84.00.

**Another wrong turn: dividing by `n − 1`.** If you write the loop as `for (i = 0; i < n; i++)`, the last `i` is `n − 1`, and it is easy to grab that number by mistake. But the average divides by how many marks there are, which is `n`.

**A third wrong turn: starting the total with the first mark.** `total = mark 1`, then a loop over marks 1 to `n`, adds mark 1 twice. Start at 0 and let the loop add every mark once.

> **Note:** In C, C++ and Java, `(double) (total / n)` is still wrong: the brackets do the whole-number division first. The cast must come before the division: `(double) total / n`.

## Writing The Solution

Check these before you submit:

- Does `total` start at 0, before the loop?
- Does the loop run `n` times and read one mark each time?
- Is the division decimal, with the cast before the `/`?
- Do you divide by `n`, not `n − 1`?
- Do you print exactly 2 decimals (`%.2f`, `setprecision(2)` with `fixed`, `toFixed(2)`)?
- Does the first sample print 84.33, and `1` with `57` print 57.00?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `3` and `78 85 90`.

[[visual:average-marks-dry-run]]

| Step | i | mark | total |
|---|---|---|---|
| start | – | – | 0 |
| add | 1 | 78 | 78 |
| add | 2 | 85 | 163 |
| add | 3 | 90 | 253 |
| average | – | – | 253 / 3 = 84.333… |

Rounded to 2 decimals, 84.33 is printed.

**What is the time complexity?** O(n): one round per mark, and one division at the end.

**What is the space complexity?** O(1) in C, C++ and Java, which read one mark at a time. The Python and JavaScript versions keep the split input, which is O(n).

**Interesting observations.**

- The average does not need the marks to be stored. A running total and the count `n` are enough. This is the same running total as a series sum.
- Rounding happens once, at the print. Never round the total or the marks on the way.

**Common mistakes.**

- Integer division, which loses the fraction.
- Casting after the division instead of before.
- Dividing by `n − 1`.
- Adding the first mark twice, or starting the total at 1.
- Printing 84.3 or 84.333 instead of exactly 84.33.

> **Note:** When a problem asks for decimals, read how many digits and what to do with ties. Here it is 2 digits, and ties are kept out of the tests on purpose.

**Related problems.** `odd-numbers-between` loops over a range with a step. `smallest-and-largest-of-n` reads `n` values in the same way, but keeps the smallest and the largest instead of a total.

**Interview follow-up.** What if the marks could be up to 10^9 and `n` up to 10^5? The total could reach 10^14, which needs a 64-bit integer, while the average is still a small decimal. Always size the total, not just the answer.

**Start the total at 0, add every mark once in an `n`-round loop, divide by `n` as a decimal, and print exactly 2 decimals.**
