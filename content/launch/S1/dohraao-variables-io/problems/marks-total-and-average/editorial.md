## Problem

**A student has 5 marks, each from 0 to 100. Print the total on line 1, and the average `total / 5` with exactly 2 decimals on line 2.**

```text
Input:  78 85 62 90 71
Output: 386
        77.20
```

This revision problem joins 3 tools from the module: adding into a variable, dividing with decimals, and printing in a fixed format. Each tool is small. The mistakes come from the joints between them.

## Understand The Problem

Let us answer the 3 questions on paper: input, process, output.

**Input.** One line with 5 whole numbers. The starter has already read them into `int` variables `m1` to `m5`.

- Can a mark be 0? **Yes.** A student can be absent for a paper.
- Can every mark be 100? **Yes.** Then the total is 500 and the average is `100.00`.
- What is the largest value of each step? The total is at most 5 × 100 = 500. That is tiny for an `int`.

**Process.** First add the 5 marks into `total`. Then divide `total` by 5, keeping the decimals.

**Output.** 2 lines. Line 1 is the total, a plain whole number like `386`. Line 2 is the average with exactly 2 digits after the point, like `77.20`.

> **Note:** Dividing by 5 is special. Any whole number divided by 5 ends in .0, .2, .4, .6 or .8. So the average always has at most 1 decimal digit, and printing 2 decimals never has to round. There is no rounding tie to worry about, and every language prints the same text.

## Coming Up With The Solution

Let us fill a few report cards by hand.

**Example 1:** `78 85 62 90 71` → `386` and `77.20`

Why this example? It is the first sample. 78 + 85 + 62 + 90 + 71 = 386. Then 386 / 5 = 77.2, and with 2 decimals that is `77.20`. Int division would give 77, which is a different answer.

**Example 2:** `45 60 52 38 70` → `265` and `53.00`

Why this example? It is the second sample, and the average is a whole number: 265 / 5 = 53. We must still print `53.00`. Plain `println` in Java prints `53.0`, and plain `cout` in C++ prints `53`. Both are wrong.

**Example 3:** `0 0 0 0 1` → `1` and `0.20`

Why this example? It is the smallest average above 0. Int division turns it into 0, and the card would say `0.00`. A real student would notice that mark going missing.

**Example 4:** `100 100 100 100 100` → `500` and `100.00`

Why this example? Every mark is at its largest. The average has 3 digits before the point. A fixed format handles that on its own.

**Observations.**

- The total is a whole number and stays an `int`. Only the average needs decimals.
- In C++ and Java, `total / 5` is int division because both sides are `int`. One side must be a `double`: `total / 5.0`.
- `double avg = total / 5;` does **not** help. The right side is worked out in int first, and only the cut result goes into the double box.
- The number to divide by is the count of papers, 5. It is easy to type 4 when you think "the last index", or when you copy code from a 4-subject problem.

> **Note:** In Python 3, `/` always gives a decimal, so `total / 5` is fine there. In JavaScript too. The int-division trap is only in C, C++ and Java, but the fixed-format trap is in every language.

### Brute force

Avoid decimals completely. The average in hundredths is `total × 100 / 5`, which is `total × 20`. That is always a whole number. So we can write the 2 decimals by hand.

```text
READ m1, m2, m3, m4, m5
total ← m1 + m2 + m3 + m4 + m5
h ← total × 20
PRINT total
PRINT h / 100, then ".", then h % 100 with 2 digits
```

For the first sample, h = 386 × 20 = 7720. So we print 77, a dot, and 20: `77.20`. This is exact, but it needs care with the 2 digits, so we use it only as a checker.

### Optimal

```text
READ m1, m2, m3, m4, m5
total ← m1 + m2 + m3 + m4 + m5
avg ← total / 5.0
PRINT total
PRINT avg with 2 decimals
```

**A wrong turn.** `double avg = total / 5;`. It feels safe, because the box is a `double`. But the division is done before the value goes in the box, and it is done in int: 386 / 5 = 77. The card says `77.00` instead of `77.20`. The student loses 0.2 marks on paper.

**Another wrong turn.** `avg = total / 4`. For the first sample this gives `96.50`, a much better result than the student earned. A tired eye might even believe it.

**A third wrong turn.** Printing the right value with no fixed format. Java's `println` writes `77.2`, and the judge expects `77.20`.

## Writing The Solution

Check these before you submit:

- Does line 1 show the total as a plain whole number?
- Is the division `total / 5.0` (or plain `/` in Python and JavaScript)?
- Do I divide by 5, the number of papers?
- Do I print exactly 2 decimals with a fixed format?
- Does `45 60 52 38 70` print `53.00` on line 2?

[[code-tabs]]

In C++, remember `#include <iomanip>` for `setprecision`. In C, one `printf` with `%d` and `%.2f` prints both lines.

## Testing / Reflection

Let us dry-run the code on the sample `78 85 62 90 71`.

[[visual:report-card-dry-run]]

| Step | total | avg |
|---|---|---|
| read | – | – |
| total | 386 | – |
| avg | 386 | 77.2 |

Then the program prints `386` and `77.20`. The 5 marks stay as they are. With int division, the last row would show 77 instead of 77.2.

**What is the time complexity?** O(1). 4 additions, 1 division and 2 prints. The brute force is O(1) too.

**What is the space complexity?** O(1): 6 `int` boxes and 1 `double`.

**Interesting observations.**

- An average is "total, then divide". Keeping the total in its own variable means you can print it and divide it without adding twice.
- The divisor decides how many decimals the exact answer has. Divide by 5 and you get at most 1. Divide by 3 and you get endless 3s or 6s, and rounding starts to matter.
- A whole-number test, like `45 60 52 38 70`, is the quickest way to catch a missing fixed format.

**Common mistakes.**

- `total / 5` in int, which prints `77.00`.
- Dividing by 4, or by the wrong count.
- Printing `77.2` instead of `77.20`.
- Printing both numbers on one line, when the card needs 2 lines.

> **Note:** When an answer has decimals, test 2 cases: one where the answer is a whole number, and one where it is not. Together they catch both the int-division trap and the fixed-format trap.

**Related problems.** `tea-stall-day-total` also prints a first value and then a second one built from it. `cricket-run-rate` divides runs by overs and prints 2 decimals, where rounding really happens.

**Interview follow-up.** What if the school gave each paper a different maximum, like 100, 100, 80, 80 and 50? Then a plain average is not fair. You would work out a percentage instead: the total divided by the sum of the maximums, times 100. That brings back rounding, and you would need to think about ties.

**Add into a total, divide by the right count with decimals, and print with a fixed format.**
