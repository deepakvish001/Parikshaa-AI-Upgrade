## Problem

**A month `m` from 1 to 12 and a year `y` from 1 to 9999. Print the number of days in that month. Use the Gregorian leap rule for February: 29 days in a leap year, 28 otherwise.**

```text
Input:  2 2000
Output: 29
```

There are only 3 answers: 31, 30, or the February answer. 7 months share 31, 4 months share 30, and February stands alone. A `switch` with grouped `case` labels writes this almost like the table in a diary. The groups use fall-through on purpose: several labels in a row lead to one shared action. This is the good side of the same feature that causes the "missing `break`" bug.

## Understand The Problem

**Input.** One line with 2 whole numbers `m y`. The starter has already read them into `int` variables.

| Days | Months |
|---|---|
| 31 | 1, 3, 5, 7, 8, 10, 12 |
| 30 | 4, 6, 9, 11 |
| 28 or 29 | 2 |

- Is 2000 a leap year? **Yes.** It is divisible by 400.
- Is 1900 a leap year? **No.** It is divisible by 100 but not by 400.
- Is 2024 a leap year? **Yes.** It is divisible by 4 and not by 100.
- Does the year matter for April? **No.** Only February looks at `y`.

**Output.** One whole number: 28, 29, 30 or 31.

**Process.** Work out once if `y` is a leap year. Then switch on `m`: each group of months gives its number of days.

> **Note:** The leap rule has 3 layers: divisible by 4 is leap, except divisible by 100, except divisible by 400. As one condition: `(y % 4 == 0 && y % 100 != 0) || y % 400 == 0`.

## Coming Up With The Solution

**Example 1:** `2 2000` → `29`

Why this example? It is the first sample. 2000 is divisible by 100, so the middle layer says "not leap". But it is also divisible by 400, so the last layer says "leap after all". Code that forgets the 400 layer prints 28.

**Example 2:** `11 2025` → `30`

Why this example? It is the second sample. November is in the 30 group, and the year does not matter. It checks that the 30 group is right.

**Example 3:** `2 1900` → `28`

Why this example? 1900 is divisible by 4, so a rule with only "divisible by 4" calls it leap and prints 29. The 100 layer says no.

**Example 4:** `8 2021` → `31`

Why this example? July and August both have 31 days, the only 2 months in a row that do. People often guess that the months simply take turns, 31, 30, 31, 30, and put August in the 30 group. The table says otherwise.

**Observations.**

- The answer depends on `m` alone for 11 of the 12 months.
- So the main decision is "which group is `m` in?", and that is a decision on exact values: a perfect `switch`.
- Inside `case 2`, a small ternary picks between 29 and 28: `leap ? 29 : 28`.
- The leap test itself is a range of layers, not exact values, so it stays a plain condition.

### Brute force

The most literal way is to let a calendar library answer. Python's `calendar.monthrange(y, m)` returns the number of days in that month as its second value:

```text
READ m, y
PRINT the number of days that calendar.monthrange(y, m) reports
```

This is a great checker, because the library was written and tested by many people. But it teaches nothing about decisions, and a judge in another language may not have it. Writing the rule yourself takes 12 short lines.

### Optimal

```text
READ m, y
leap ← (y % 4 = 0 AND y % 100 ≠ 0) OR y % 400 = 0
SWITCH m:
    CASE 1, 3, 5, 7, 8, 10, 12: days ← 31; BREAK
    CASE 4, 6, 9, 11:           days ← 30; BREAK
    CASE 2:                     days ← leap ? 29 : 28; BREAK
PRINT days
```

In C, C++, Java and JavaScript, the grouped labels are written one after another: `case 1: case 3: case 5:` and so on, then the action and a `break`. When `m` is 3, the program jumps to `case 3:`, falls through the empty labels below it, sets `days` to 31, and stops at `break`. Python has no classic `switch`, so the Python reference checks `m in (1, 3, 5, 7, 8, 10, 12)` in an `if-elif` chain, which is the same idea.

**A wrong turn: February is always 28.** It is easy to remember "February has 28 days" and stop there. Then every leap year is wrong. The sample `2 2000` prints 28.

**Another wrong turn: the leap rule without 400.** Writing `y % 4 == 0 && y % 100 != 0` handles 2024 and 1900 correctly, but it calls 2000 and 1600 "not leap". Each layer of the rule exists for a reason, and the last layer is the one most often lost.

**A third wrong turn: a missing `break` after a group.** If the 31 group has no `break`, the program falls from `days = 31;` straight into `days = 30;`. Every 31-day month then prints 30. Fall-through between labels with no code is what you want; fall-through after an action is a bug.

> **Note:** Fall-through is safe only between labels that have no code of their own. Once a group has done its work, end it with `break`.

## Writing The Solution

Check these before you submit:

- Does the 31 group hold exactly 1, 3, 5, 7, 8, 10 and 12?
- Does the 30 group hold exactly 4, 6, 9 and 11?
- Does every group end with `break`?
- Does the leap test have all 3 layers, including `y % 400 == 0`?
- Is the `||` outside the bracket around `y % 4 == 0 && y % 100 != 0`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `2 2000`.

[[visual:month-dry-run]]

| Step | m | y | leap | days |
|---|---|---|---|---|
| read | 2 | 2000 | – | – |
| leap | 2 | 2000 | true | – |
| group | 2 | 2000 | true | 29 |
| print | 2 | 2000 | true | 29 |

`y % 4 == 0` is true, `y % 100 != 0` is false, so the bracket is false. Then `y % 400 == 0` is true, so `leap` is true. The switch jumps to `case 2`, and `leap ? 29 : 28` gives 29.

**What is the time complexity?** O(1): one leap test and one jump, for any month and year. The brute force is O(1) too, but it calls a library.

**What is the space complexity?** O(1): 2 inputs, 1 `bool` and 1 answer.

**Interesting observations.**

- In 400 years there are 97 leap years: 100 years divisible by 4, minus 4 divisible by 100, plus 1 divisible by 400. That is why the Gregorian year is 365.2425 days long on average.
- A popular trick counts the knuckles of your fist: each knuckle is a 31-day month and each gap between knuckles is a shorter month. July lands on the last knuckle, and August starts again on the first one, which is why they are both long.
- The 3 groups cover all 12 months, so no `default` is needed here. If `m` could be 13, a `default` that prints an error would be the safe choice.

**Common mistakes.**

- Making February always 28.
- Leaving the 400 layer out of the leap rule.
- Putting a 30-day month, often September, in the 31 group.
- Forgetting `break` after a group, so one group falls into the next.
- Writing the leap rule without brackets, so `&&` and `||` mix wrongly.

> **Note:** Test every group at least once, February in all 3 kinds of year (like 2024, 1900 and 2000), and the ends of the range: month 1, month 12, year 1 and year 9999.

**Related problems.** `calculator-switch` uses a `switch` where every `case` needs its own `break`. `next-date` builds on this problem: once you know how many days a month has, you can find the day after any date.

**Interview follow-up.** How would you count the days from 1 January to a given date in the same year? Add the days of all the months before `m`, then the day of the month. With a `switch` you can even let fall-through do the adding, starting from the month before `m` and falling down to January. A loop does it more simply, and loops are next.

**Group the cases that share an answer, let them fall through on purpose, end every group with `break`, and give February the full 3-layer leap rule.**
