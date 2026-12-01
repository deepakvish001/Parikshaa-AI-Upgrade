## Problem

**A real date `d m y`, with `y` from 1 to 9999 and never 31 December 9999. Print the date of the next day as `d m y`.**

```text
Input:  31 12 2025
Output: 1 1 2026
```

Most days the answer is easy: add 1 to the day. The skill is in the other days, the last day of each month. To know if a day is the last one, we need the length of the month. A `switch` with grouped cases gives that length in a clean way, because the months fall into 3 groups. After that, a small `if-else` moves the day, and only on 31 December does the year change.

## Understand The Problem

**Input.** One line with 3 whole numbers `d m y`. The starter has already read them into `int` variables.

- Is the date always real? **Yes.** We never get `31 4` or `29 2 2023`, so we do not need to check it.
- Can the year change? **Yes**, but only after 31 December.
- Why not 31 December 9999? Its next day is in the year 10000, which is outside the allowed years.
- Which years are leap years? Those that divide by 4 and not by 100, or that divide by 400. In a leap year February has 29 days.

**Output.** 3 numbers on one line with a single space between them, like `1 1 2026`. No leading zeros.

**Process.** Find `max_day`, the number of days in month `m`. If `d` is less than `max_day`, add 1 to `d`. Else set `d` to 1 and move to the next month. If the month was 12, the next month is 1 of the next year.

> **Note:** Only 1 question decides almost everything: "is today the last day of its month?" Find `max_day` first, and the rest is a short `if-else`.

## Coming Up With The Solution

Let us turn some register pages by hand, the way Basant does at midnight.

**Example 1:** `31 12 2025` → `1 1 2026`

Why this example? It is the first sample, and the only kind of date where all 3 numbers change. Code with no special case for December prints `1 13 2025`, a month that does not exist.

**Example 2:** `28 2 2024` → `29 2 2024`

Why this example? It is the second sample. 2024 is a leap year, so February has 29 days and 28 is not the last day. Code that gives February 28 days always prints `1 3 2024`.

**Example 3:** `30 4 2025` → `1 5 2025`

Why this example? April has 30 days, so 30 is its last day. Code that puts April with the 31-day months prints `31 4 2025`.

**Example 4:** `28 4 2023` → `29 4 2023`

Why this example? It looks harmless, but it catches a missing `break`. If the 30-day group falls through into the February case, April gets 28 days, and the code prints `1 5 2023`.

**Observations.**

- The months fall into exactly 3 groups: 31 days (1, 3, 5, 7, 8, 10, 12), 30 days (4, 6, 9, 11), and February. That is 3 grouped cases in 1 `switch`.
- Inside the February case, a ternary picks 29 or 28: `leap ? 29 : 28`.
- Only the last day of a month needs care. On every other day, the month and year stay the same.

### Brute force

Ask a calendar that already knows the rules. Python's `datetime.date(y, m, d)` makes the date, and adding `timedelta(days=1)` moves it to the next day, with every rollover done for us:

```text
READ d, m, y
today    ← the calendar date (y, m, d)
tomorrow ← today + 1 day
PRINT the day, month and year of tomorrow
```

This is a perfect checker, and we use it to test our code. But it hides the whole rule inside a library, and C has nothing like it. In an interview you are expected to write the month lengths and the rollover yourself.

### Optimal

```text
READ d, m, y
leap ← (y % 4 == 0 AND y % 100 ≠ 0) OR y % 400 == 0
SWITCH m:
    CASE 1, 3, 5, 7, 8, 10, 12: max_day ← 31; BREAK
    CASE 4, 6, 9, 11:           max_day ← 30; BREAK
    CASE 2:                     max_day ← leap ? 29 : 28; BREAK
IF d < max_day:
    d ← d + 1
ELSE:
    d ← 1
    IF m == 12: m ← 1; y ← y + 1
    ELSE:       m ← m + 1
PRINT d, m, y
```

In C, C++, Java and JavaScript the grouped cases are written as `case 1: case 3: case 5: ...` one after another, with no code between them. The program falls through the empty cases to the shared line. That is fall-through used on purpose. In Python, which has no `switch`, each group becomes an `if` or `elif` with `m in (...)`.

**A wrong turn: no year rollover.** "After the last day, go to day 1 of the next month" sounds complete. But after December that gives month 13: `31 12 2025` prints `1 13 2025`.

**Another wrong turn: no leap year.** Setting February to 28 always works for 3 years out of 4. In a leap year, `28 2 2024` jumps to March and skips 29 February.

**A third wrong turn: a missing `break`.** If the line `max_day = 30;` has no `break` after it, the program falls into `case 2` and sets `max_day` to 28 or 29. Every 30-day month then ends 1 or 2 days early.

> **Note:** Every non-empty case needs its own `break`. Leave a case empty only when you **want** it to share the next case's code, and keep those empty cases right next to each other.

## Writing The Solution

Check these before you submit:

- Does the 31-day group list 7 months, with both 7 and 8?
- Does the 30-day group list 4 months, starting with April?
- Does every group end with `break`?
- Is February `leap ? 29 : 28`, with brackets in the leap rule?
- Is it `d < max_day`, so that the last day itself rolls over?
- After December, do you set `m` to 1 **and** add 1 to `y`?
- Do you print `d m y` with single spaces and no leading zeros?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `31 12 2025`.

[[visual:next-date-dry-run]]

| Step | d | m | y | leap | max_day |
|---|---|---|---|---|---|
| read | 31 | 12 | 2025 | – | – |
| leap | 31 | 12 | 2025 | false | – |
| len | 31 | 12 | 2025 | false | 31 |
| roll | 1 | 1 | 2026 | false | 31 |

Then `1 1 2026` is printed. `d` was not less than `max_day`, so the day became 1. The month was 12, so the month became 1 and the year went up by 1.

**What is the time complexity?** O(1): 1 `switch`, 1 leap test and 2 comparisons, for any date. The brute force is O(1) too.

**What is the space complexity?** O(1): 3 numbers, `leap` and `max_day`.

**Interesting observations.**

- Out of 365 days in a normal year, only 12 are the last day of a month, and only 1 changes the year. A test set made of random days would almost never reach them. That is why our tests pick month ends on purpose.
- The leap rule matters for just 1 date in 4 years: 28 February. On every other date the answer is the same in a leap year and in a normal one.
- `switch` cannot test a range like "1 to 11", but it is perfect here because each month is 1 exact value.

**Common mistakes.**

- No special case for December, so the month becomes 13.
- February always 28, or the leap rule without its 100 or 400 parts.
- April, June, September or November with 31 days.
- A missing `break`, so a group falls into the next case.
- `d <= max_day` instead of `d < max_day`, so the last day becomes day 32 or 31.

> **Note:** For any date code, test the last day of a 31-day month, of a 30-day month, of February in a leap and a normal year, and of December. Those 5 dates catch most bugs.

**Related problems.** `movie-ticket-price` also picks a value from a small set of exact days, and uses a ternary for a 2-way choice. `month-days-switch` is the month-length `switch` on its own, and is a good warm-up before this one.

**Interview follow-up.** How would you print the date of the day **before**? If `d` is more than 1, subtract 1. Else move to the previous month and set `d` to that month's length. Before January comes December of the year before. Notice that now you need the length of the **previous** month, so the `switch` must run on the new month, after you move.

**Get the month length from a switch with grouped cases, add 1 to the day unless it is the last one, and let only 31 December change the year.**
