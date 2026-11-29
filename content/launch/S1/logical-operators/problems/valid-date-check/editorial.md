## Problem

**A date `d m y`, with `d` from 1 to 40, `m` from 1 to 15 and `y` from 1 to 9999. Print `VALID` if the date exists in the Gregorian calendar, else `INVALID`.**

```text
Input:  29 2 2024
Output: VALID
```

This is the biggest rule of the chapter. A date is real only if 3 things hold together: the month exists, the day is at least 1, and the day is not more than the length of that month. The length depends on the month, and for February it also depends on the leap-year rule. So we build small `bool` facts with `||` and `&&`, and then use them in a few plain `if` blocks. No `else if` and no `switch` are needed.

## Understand The Problem

**Input.** One line with 3 whole numbers `d m y`. The starter has already read them into `int` variables.

- Can the month be wrong? **Yes.** `m` can be 13, 14 or 15, and such a date is `INVALID` whatever the day is.
- Can the day be 0? **No.** `d` is at least 1, so we only need to check the upper end of the day.
- Can the day be too big? **Yes**, up to 40. No month has more than 31 days.
- Which years are leap years? Those that divide by 4 and not by 100, or that divide by 400. We use this rule for every year from 1 to 9999.

**Output.** One word: `VALID` or `INVALID`, in capital letters.

**Process.** Check the month. If it is fine, find the number of days in it, and compare `d` with that number.

> **Note:** Split a big rule into named facts: `leap`, `long31`, `short30`. Each fact is one short line that you can check on its own. The final decision then reads almost like the statement.

## Coming Up With The Solution

Let us check some form dates by hand, the way Neelima would.

**Example 1:** `29 2 2024` → `VALID`

Why this example? It is the first sample. 2024 divides by 4 and not by 100, so it is a leap year, and February has 29 days. Code with no leap-year rule says `INVALID` here.

**Example 2:** `31 4 2025` → `INVALID`

Why this example? It is the second sample. April has 30 days, so day 31 does not exist. Code that gives April 31 days says `VALID`.

**Example 3:** `29 2 1900` → `INVALID`

Why this example? 1900 divides by 4, but it also divides by 100 and not by 400. So it is **not** a leap year. Code that only checks `y % 4 == 0` says `VALID` here.

**Example 4:** `29 2 2000` → `VALID`

Why this example? 2000 divides by 100, but it also divides by 400, so it **is** a leap year. Code that forgets the 400 part says `INVALID` here.

**Observations.**

- The 31-day months are 1, 3, 5, 7, 8, 10 and 12: one `||` of 7 equalities. Note that 7 and 8 are both long.
- The 30-day months are 4, 6, 9 and 11: one `||` of 4 equalities.
- Every other month from 1 to 12 is February, which has 28 days, or 29 when `leap` is true.
- The leap rule needs its brackets: `(y % 4 == 0 && y % 100 != 0) || y % 400 == 0`.

### Brute force

Ask a calendar that already knows the rules. Python has one built in: `datetime.date(y, m, d)` makes a date, and it refuses with an error when the date does not exist:

```text
TRY:
    make the date (y, m, d)
    PRINT "VALID"
IF IT FAILS:
    PRINT "INVALID"
```

This is a perfect checker, because the library was tested by millions of people. But it teaches nothing about the rule, it needs `try`, which we have not met, and C has nothing like it. In an interview you must write the rule yourself.

### Optimal

```text
READ d, m, y
leap    ← (y % 4 == 0 AND y % 100 ≠ 0) OR y % 400 == 0
long31  ← m is 1, 3, 5, 7, 8, 10 or 12
short30 ← m is 4, 6, 9 or 11
IF m < 1 OR m > 12:
    ans ← "INVALID"
ELSE:
    max_day ← 28
    IF long31:            max_day ← 31
    IF short30:           max_day ← 30
    IF m == 2 AND leap:   max_day ← 29
    IF d <= max_day: ans ← "VALID"
    ELSE:            ans ← "INVALID"
PRINT ans
```

The 3 `if` blocks that set `max_day` are separate, not chained. That is safe because at most one of them can be true for any month.

**A wrong turn: no leap year.** Keeping February at 28 always looks fine for most dates. But the sample `29 2 2024` then prints `INVALID`.

**Another wrong turn: only `y % 4 == 0`.** It gets 2024 right and 2023 right, so it feels done. But 1900, 2100 and 2200 become leap years, and `29 2 1900` prints `VALID`.

**A third wrong turn: `m < 1 && m > 12`.** The rule "the month is from 1 to 12" is `1 <= m && m <= 12`. Its NOT, by De Morgan's law, is `m < 1 || m > 12`. Flipping the comparisons but keeping `&&` gives a test that no month can pass, so month 13 slips through.

> **Note:** Every rule with an "or" needs its 2 sides checked. For the leap rule, test a plain leap year (2024), a plain normal year (2023), a century that is not leap (1900) and a century that is (2000).

## Writing The Solution

Check these before you submit:

- Does `leap` have the brackets around the 4 and 100 part?
- Does `long31` list 7 months, with both 7 and 8?
- Does `short30` list 4 months, starting with April?
- Is the month test `m < 1 || m > 12`, with `||`?
- Is February's 29 set only when `m == 2 && leap`?
- Do you print `VALID` and `INVALID` in capital letters?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `29 2 2024`.

[[visual:date-dry-run]]

| Step | d | m | y | leap | long31 | short30 | max_day | ans |
|---|---|---|---|---|---|---|---|---|
| read | 29 | 2 | 2024 | – | – | – | – | – |
| leap | 29 | 2 | 2024 | true | – | – | – | – |
| month | 29 | 2 | 2024 | true | false | false | – | – |
| feb | 29 | 2 | 2024 | true | false | false | 29 | – |
| day | 29 | 2 | 2024 | true | false | false | 29 | VALID |

Then `VALID` is printed. Neither `long31` nor `short30` was true, so `max_day` stayed 28 until the February block raised it to 29.

**What is the time complexity?** O(1): a fixed number of comparisons, whatever the date. The brute force is O(1) too.

**What is the space complexity?** O(1): 3 numbers, 3 `bool` facts and `max_day`.

**Interesting observations.**

- The rule of thumb "31 days, then 30, then 31" breaks at July and August, which are both 31. That is why listing the months is safer than any pattern.
- Short-circuit helps the leap rule: for most years `y % 4 == 0` is false, and the `&&` stops at once.
- 1 in every 4 years is a leap year, except 3 century years in every 400. So 400 years have exactly 97 leap years.

**Common mistakes.**

- No leap year at all.
- The leap rule without the 100 part, or without the 400 part.
- Dropping the brackets in the leap rule.
- April, June, September or November with 31 days.
- `&&` in the month test, where De Morgan's law needs `||`.

> **Note:** Every month has 2 sharp spots: its last day, which is `VALID`, and the day after, which is `INVALID`. Testing both for February in a leap and a normal year catches most bugs.

**Related problems.** `shop-open-now` also builds its answer from `||` groups inside an `&&`, with brackets that change the meaning. `leap-year-rule` is the leap rule on its own, and it is worth solving first.

**Interview follow-up.** How would you print the date of the next day? If `d` is less than `max_day`, add 1 to the day. Else set the day to 1 and add 1 to the month; and if the month was 12, set it to 1 and add 1 to the year. The same `max_day` you built here does all the work.

**To check a date, build small named facts with `||` and `&&` first, then let a few plain `if` blocks set the month length, and compare the day with it.**
