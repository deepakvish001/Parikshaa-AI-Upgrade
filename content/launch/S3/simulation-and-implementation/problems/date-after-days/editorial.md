## Problem

**For each question, a date `D M Y` and a number of days `d`: print the date that comes `d` days later and its weekday, with leap years by the Gregorian rule. 1 January 1900 was a Monday, and `d` can be as large as 10^9.**

```
Input:
2
28 2 2100 1
28 2 2000 1

Output:
1 3 2100 Monday
29 2 2000 Tuesday
```

The year 2100 is not a leap year, so the day after 28 February 2100 is 1 March. The year 2000 is a leap year, so the day after 28 February 2000 is 29 February.

## Understand The Problem

This is a calendar problem, and a calendar is a small machine with a few rules. Most wrong answers here come from 1 forgotten rule, and the rest come from turning the calendar 1 day at a time when `d` is huge. So we first write the rules as a checklist.

In our own words: the Sri Krishna temple trust in Udupi plans its festivals far ahead. For a date `D M Y` they ask: "what date is it `d` days after this one, and which weekday?" Sometimes `d` is 0 (the same day), and sometimes it is 10^9, which is about 2.7 million years. They want the answer in the same form: day, month, year, then the weekday name.

**Checklist from the statement.**

1. Months have 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30 and 31 days, January to December.
2. In a leap year February has 29 days.
3. A year is a leap year if it is divisible by 4, **except** years divisible by 100, which are leap years only if they are also divisible by 400. So 2024 and 2000 are leap years; 1900 and 2100 are not.
4. 1 January 1900 was a Monday. The weekdays repeat every 7 days.
5. "`d` days later" means: turn the calendar forward by 1 day, `d` times. With `d = 0` the date does not change.
6. Print `D M Y` and the weekday name with a capital first letter, separated by spaces, with no leading zeros.

Rule 3 has 3 parts, and rule 3 is where most programs break. Say it slowly: divisible by 4, but not by 100, unless by 400.

Now the limits.

- `q` is up to 10^4 questions.
- The start year is from 1900 to 9999, and the start date is a real date.
- `d` is from 0 to 10^9. The answer year can be close to 2.75 million. It is still printed as a plain number.
- All values fit in a 32-bit `int`: the largest is about `10^9 + 3·10^6`, below 2147483647. We still use 64-bit integers, because they cost nothing here and remove the question.

> **Note:** Turning the calendar 1 day at a time is the literal reading of rule 5. It is correct, and it is about 10^9 steps for 1 question. The limits tell us we need a bigger step.

## Coming Up With The Solution

Let's work some small cases by hand. Each one checks 1 rule.

**Example 1:** `28 2 2100`, `d = 1` → `1 3 2100 Monday`.

**Why this example?** 2100 is divisible by 4 and by 100, but not by 400. So it is not a leap year and February ends on the 28th. A program with only the "divisible by 4" rule prints `29 2 2100`, a day that does not exist.

**Example 2:** `28 2 2000`, `d = 1` → `29 2 2000 Tuesday`.

**Why this example?** 2000 is divisible by 400, so it is a leap year after all. A program that stops at "divisible by 100, so not a leap year" prints `1 3 2000`. Examples 1 and 2 together check all 3 parts of rule 3.

**Example 3:** `1 1 1900`, `d = 10^9` → `4 1 2739807 Sunday`.

**Why this example?** It is the largest `d`. The weekday is easy: 10^9 = 7 · 142857142 + 6, so it is 6 weekdays after Monday, a Sunday. The date is the hard part. 1 day at a time, this is 10^9 steps for 1 question, and there can be 10^4 questions.

Let's also do the weekday of Example 1 by hand, because we need a method for it. From 1 January 1900 to 1 January 2100 there are 200 years. Leap years among 1900 to 2099: the multiples of 4 are 1900, 1904, ..., 2096, that is 50 of them. 1900 is not a leap year, and 2000 is. So there are 49 leap years and `200 · 365 + 49 = 73049` days. Then January 2100 has 31 days and February up to the 28th adds 27 more, so 28 February 2100 is day `73049 + 31 + 27 = 73107` after 1 January 1900. Add `d = 1`: `73108`, and `73108 mod 7 = 0`. 0 days after a Monday is a Monday. That matches.

**State.** What do we keep while we move forward?

- `y`: the current year.
- `rest`: how many days we still have to move **after 1 January of year `y`**.

The trick is in the second item. Moving from the middle of a year is messy. So first we move back to 1 January of the start year, and add those days to `d`. For example, 20 November 2099 is day 323 after 1 January 2099 (304 days in January to October, plus 19). So "20 November 2099 plus 500 days" is the same as "1 January 2099 plus 823 days". Now every step is a whole year or a whole month from the start of it, and we never need a "partial year" case.

### Brute force

Do rule 5 literally. Keep `D`, `M`, `Y` and add 1 day, `d` times. When `D` passes the length of month `M`, go to day 1 of the next month; when `M` passes 12, go to January of the next year. For the weekday, count the days from 1 January 1900 to the start date and add `d`.

```
repeat d times:
    D = D + 1
    if D > month_len(M, Y): D = 1, M = M + 1
    if M > 12: M = 1, Y = Y + 1
```

It is clearly correct, and it is the best tool to check a faster program on small `d`. But for Example 3 it is 10^9 steps. Our C++ version of this loop took about 1.1 seconds for that 1 question. With 10^4 questions it would take hours.

### Optimal

Look for a cycle. The Gregorian calendar repeats every 400 years, and we can count exactly how long that is.

- In 400 years, the multiples of 4 are 100 years.
- Of those, the multiples of 100 are 4 years, and they are not leap years.
- Of those 4, the multiple of 400 is 1 year, and it is a leap year again.

So 400 years have `100 - 4 + 1 = 97` leap years, and `400 · 365 + 97 = 146097` days. That is the key number. Adding 146097 days to any date gives the same day and month, 400 years later. There is even a bonus: `146097 = 7 · 20871`, so the weekday repeats too.

The plan for 1 question:

1. Move to 1 January of year `Y`: `off` = days from 1 January to `D M Y`. Set `rest = off + d`.
2. Jump whole cycles: `Y = Y + 400 · (rest / 146097)` and `rest = rest mod 146097`. Now `rest < 146097`.
3. Walk whole years: while `rest ≥` the length of year `Y`, subtract it and go to `Y + 1`. This is at most 400 steps.
4. Walk whole months: while `rest ≥` the length of month `M` in year `Y`, subtract it and go to the next month. This is at most 11 steps.
5. The day is `rest + 1`.
6. The weekday is `(days from 1 January 1900 to the start date + d) mod 7`, with 0 meaning Monday.

For step 6 we count the days before year `Y` with a formula, not a loop. The number of leap years from year 1 to year `p` is `p/4 - p/100 + p/400` (integer division): the 3 parts of rule 3, counted. So the leap years from 1900 to `Y - 1` are that count for `p = Y - 1` minus the count for `p = 1899`. The days before year `Y` are `365 · (Y - 1900)` plus that.

Small helpers make each line read like a rule:

```
is_leap(y)    = y % 4 == 0 and (y % 100 != 0 or y % 400 == 0)
month_len(m, y) = 29 if m == 2 and is_leap(y) else MONTH[m]
year_len(y)   = 366 if is_leap(y) else 365
```

Let's run the plan on `20 11 2099` with `d = 500`. Step 1: `off = 323`, so `rest = 823`. Step 2: 823 is less than 146097, so no jump. Step 3: 2099 has 365 days, `rest = 458`, year 2100. 2100 has 365 days too (not a leap year!), `rest = 93`, year 2101. 93 is less than 365, so we stop. Step 4: January has 31 days, `rest = 62`; February 2101 has 28, `rest = 34`; March has 31, `rest = 3`; April has 30 and 3 is less, so we stop in April. Step 5: day `3 + 1 = 4`. The answer is 4 April 2101.

Why is the jump correct? Take the date "1 January of year `y`, plus `rest` days". If `rest ≥ 146097`, the first 146097 of those days are exactly 400 full years, `y` to `y + 399`, whatever `y` is, because any 400 years in a row contain exactly 97 leap years. So "1 January `y` plus `rest`" is the same date as "1 January `y + 400` plus `rest - 146097`". Doing that `rest / 146097` times at once is step 2.

**Wrong turn 1: only "divisible by 4".** It is the rule many of us learned at school. **But this gives the wrong answer!** On Example 1 it prints `29 2 2100`. It also breaks the weekday: counting from 1900, it adds a leap day for 1900 itself, so every weekday after 28 February 1900 is 1 day late, and Example 2 prints `29 2 2000 Wednesday` instead of `Tuesday`. Over a long walk it also counts 3 extra days in every 400 years, so a big `d` lands days away from the real date.

**Wrong turn 2: turn the calendar 1 day at a time.** Correct, and far too slow, as we measured. Even "1 year at a time" is too slow: 10^9 days is about 2.7 million years per question.

**Wrong turn 3: decide "leap year?" once, for the start year.** This is a state bug. The program computes `leap = is_leap(Y)` before the walk and then uses that 1 value for every year and every February. On Example 3, 1900 is not a leap year, so the walk treats every year as 365 days, and it prints `19 3 2739807` instead of `4 1 2739807`. The state "which year are we in" changes during the walk, so anything that depends on it must be computed again for each year.

**Wrong turn 4: jump cycles but forget to go back to 1 January.** If you jump from 20 November and then walk years "from 20 November to 20 November", you must ask whether that span contains 29 February of this year or of the next year. That is exactly where off-by-one bugs live. Moving to 1 January first removes the question.

> **Note:** A cycle is the classic way out of a long simulation. Find the length of 1 full cycle, check that the state is the same after it, and jump over as many whole cycles as fit. Then simulate only what is left.

**C++.** `long long` for `y`, `d` and `rest`, though `int` would fit. `bool isLeap(long long y)` and `int monthLen(int m, long long y)` as small functions, an array `MONTH[13]` with index 0 unused, and an array of the 7 weekday names. Build all answers in 1 `string` and print once.

**Java.** The same, with `static boolean isLeap(long y)` and `static int monthLen(int m, long y)`. Read lines with `BufferedReader` and `StringTokenizer`, and print once from a `StringBuilder`.

**Python and JavaScript.** Integer division is `//` in Python and `Math.floor(x / y)` in JavaScript; all values stay far below 2^53, so JavaScript numbers are exact.

## Writing The Solution

Before typing, check the plan against the checklist:

- Does `is_leap` have all 3 parts of rule 3?
- Is the month length computed for the **current** year `y`, not the start year?
- Is the weekday computed from the **start** date plus `d`, with 0 meaning Monday?
- Does `d = 0` give the same date back? (`rest = off`, no jump, no year step, and the month walk returns to `D`.)
- Is the output `D M Y Weekday` with no leading zeros?

[[code-tabs]]

All 3 versions follow the 6 steps of the plan in the same order. The C++ and Java versions keep the helpers `isLeap`, `monthLen` and `yearLen` at the top, so the loop in `main` is short. The Python version has the same helpers. In each, the 2 `while` loops are the year walk and the month walk, and each runs only a few hundred times at most.

## Testing / Reflection

Let's watch the code on 1 question: 20 November 2099 plus 500 days.

[[visual:calendar-dry-run]]

The code first moves to 1 January 2099, so `rest` is 823. There is no whole cycle to jump. The year walk takes off 2099 and 2100, both 365 days, and stops in 2101 with `rest` 93. The month walk takes off January, February and March and stops in April with `rest` 3. The answer is 4 April 2101.

**Corner cases**, each with what the code does:

- `d = 0`: the same date and its own weekday.
- 28 February of a year divisible by 100 but not by 400 (1900, 2100): the next day is 1 March.
- 28 February of a year divisible by 400 (2000, 2400): the next day is 29 February.
- 29 February plus 365 days: 28 February of the next year, since the next year has no 29 February.
- 31 December plus 1 day: 1 January of the next year.
- `d` exactly 146097: the same day and month, 400 years later, and the same weekday.
- The largest `d` from 31 December 9999: the year goes past 2.7 million and is printed in full.

Then the stress test against the 1 day at a time brute force, on small `d` and dates close to century years:

```
for i in $(seq 1 300); do
  echo "$i 20 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  python3 reference.py < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

The `small` mode picks dates 2 years before to 1 year after a century year and `d` up to 3000, so the walk crosses 1900, 2000, 2100 or 2400 very often. Our reference agreed on all 300. The "divisible by 4" version failed on the first seed. For the big `d`, the brute force is too slow, so we also checked the reference against a C++ version of the 1 day at a time loop on a few questions with `d` near 10^9: same answers.

> **Note:** A good stress test for a calendar puts the dates where the rules change: the end of February, the end of December, and the century years. Random dates hit those rarely; the generator must aim at them.

**Time complexity:** O(q · 400) in the worst case: per question, at most 11 months for `off`, 1 jump, at most 400 years and at most 11 months. That is about 4·10^6 simple steps for 10^4 questions.

**Space complexity:** O(q) for the output, O(1) besides that.

Interesting observations:

- **146097 is a multiple of 7.** So the date and the weekday repeat with the same 400-year cycle. That is a happy accident of the Gregorian calendar.
- **The weekday needs no walking at all.** It depends only on the total number of days, so it is 1 formula: days before the start date, plus `d`, mod 7.
- **Moving to 1 January first makes the state simple.** The state is just `(y, rest)`, and every step removes a whole year or a whole month.

How we tested it:

- The samples check 2100, 2000 and the largest `d`.
- Tests aimed at 28 February and 29 February of century and leap years catch a wrong leap rule.
- Tests with `d` near 10^9 stop the 1 day at a time program.
- Many questions crossing several leap years catch a leap flag computed only for the start year.
- Tests with `d = 0`, 31 December and 1 January check the edges of the walk.

Common mistakes:

- The leap rule without the 100 and 400 parts.
- Using the start year's February for every year.
- Counting the weekday from the wrong anchor, or with 0 meaning Sunday instead of Monday.
- Turning the calendar 1 day at a time when `d` is huge.

Related problems in this chapter: `clock-hand-angles` (a cycle of 12 hours in a different form) and `state-cycle-shortcut` (jump over whole cycles of a longer simulation).

Interview follow-ups:

- **What if `d` can be negative (days before)?** Move to 1 January as before; if `rest` is negative, jump back whole cycles until it is not, and then walk forward as usual. Python's `//` and `%` already do this; in C++ and Java you must fix the sign by hand.
- **What if `d` is up to 10^18?** The jump still works; only the types change. `rest / 146097` and the year then need 64-bit integers, and the year can reach about 2.7·10^15.
- **What if we need the number of days between 2 dates?** Convert each date to "days since 1 January 1900" with the same formula, and subtract.

**Revision card:** leap year if divisible by 4 and not by 100, or divisible by 400. Move to 1 January, jump `rest / 146097` cycles of 400 years, walk at most 400 years and 11 months, day is `rest + 1`. The weekday is `(days since 1 January 1900 + d) mod 7`.

**When a simulation repeats after a fixed number of steps, measure the cycle once, jump over it, and simulate only the part that is left.**
