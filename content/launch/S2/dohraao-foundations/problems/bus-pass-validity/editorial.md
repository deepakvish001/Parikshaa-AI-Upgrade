## Problem

**For each bus pass we get two dates, the issue date and today, as `DD-MM-YYYY`. The pass is valid when today is at most 30 days after the issue date. We must print `VALID` or `EXPIRED`, counting real month lengths and leap years.**

```text
Input                       Output
3                           VALID
01-07-2025 31-07-2025       EXPIRED
14-02-2024 16-03-2024       VALID
28-12-2023 05-01-2024
```

The first pass is used exactly 30 days later: still valid. The second crosses 29 February 2024, so the gap is 31 days. The third crosses New Year, and the gap is only 8 days.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later. In Polya's words: what is the unknown, what is given, and what is the condition?

> **Note:** This is a revision problem, so the statement does not name the tool. Picking the tool is part of the work. Read the words slowly and ask which pattern they point to.

Let's break the statement into its **key parts**:

- The **unknown** is one word per pass: `VALID` or `EXPIRED`.
- The **given** is two dates as **text** in a fixed shape: two digits, a dash, two digits, a dash, four digits.
- The **condition** is "the number of days from the issue date to today is **at most 30**". Equal to 30 is valid.
- **Real calendars**: months have different lengths, and February depends on the year.

We write the whole program ourselves, so let's write its shape first:

```cpp
int main() {
    // read t
    // for each pass: read the two dates as words
    //     cut each date into day, month, year
    //     turn each date into a day number
    //     gap = today - issue; print VALID if gap <= 30
    return 0;
}
```

### Questions about the input

- Can the two dates be in different years? **Yes**, and far apart too.
- Can today be before the issue date? **No**.
- Which years? **2000 to 2099**.
- Are the dates always real dates? **Yes**. No `31-04` or `29-02-2025`.

### Questions about the rule

- Is 30 days later valid? **Yes**.
- Is 31 days later valid? **No**.
- Is the issue day itself valid? **Yes**, the gap is 0.

## Coming Up With The Solution

Let's look at a few examples first.

```text
01-07-2025 31-07-2025   ->  VALID
```

**Why this example?** Same month, gap exactly 30. It checks that we use `<= 30`, not `< 30`.

```text
14-02-2024 16-03-2024   ->  EXPIRED
```

**Why this example?** 2024 is a leap year. From 14 February to 29 February is 15 days, and then 16 more days: 31. If we forget leap years, we get 30 and say `VALID`.

```text
10-03-2023 10-03-2024   ->  EXPIRED
```

**Why this example?** Same day and month, one year later. If we look only at the day and the month, the gap looks like 0.

Some observations:

- Subtracting two dates is hard. Subtracting two **numbers** is easy. So let's turn each date into one number: its **day number**, counted from 1 January 2000.
- The day number of `d-m-y` is: all the days of the full years before `y`, plus all the days of the full months before `m` in year `y`, plus `d`.
- A **days-in-month table** `DAYS[1..12]` and a function `is_leap(y)` give every month length. February gets 29 when `is_leap(y)` is true.
- The text has a fixed shape, so `text[0:2]`, `text[3:5]` and `text[6:10]` cut out the day, the month and the year. In C++ `substr(3, 2)` takes a start and a **length**; in Java `substring(3, 5)` takes a start and an **end**.

### Brute force

Start at the issue date and step one day at a time, rolling the month and the year over, until we reach today or have stepped more than 30 days:

```python
while (y, m, d) != target and steps <= 30:
    d += 1
    if d > month_len(m, y):
        d = 1
        m += 1
        if m > 12:
            m = 1
            y += 1
    steps += 1
```

This is correct and stops after at most 31 steps, so it is not even slow. But the roll-over rules are easy to get wrong, and it answers only "is the gap above 30?", not "what is the gap?".

### Optimal

Make `year_start[k]` = the number of days before 1 January of year `2000 + k`, once, with a loop over 100 years. Then `day_number(d, m, y) = year_start[y - 2000] + (days of months 1 .. m - 1 in year y) + d`. The gap is `day_number(today) - day_number(issue)`.

Let's run it by hand on `14-02-2024 16-03-2024`, starting from the first date:

- Issue: `year_start[24]` counts 2000 to 2023: 24 years, 6 of them leap, so `24 · 365 + 6 = 8766`. Months before February: January, 31. Plus 14. Day number `8766 + 31 + 14 = 8811`.
- Today: the same `8766`, plus January 31 and February **29** (2024 is leap), plus 16. Day number `8766 + 60 + 16 = 8842`.
- Gap: `8842 - 8811 = 31`. Above 30, so `EXPIRED`.

A wrong turn worth seeing: a quick idea is `gap = (m2 - m1) · 30 + (d2 - d1)`, "every month is about 30 days". On `31-01-2025 02-03-2025` it gives 31, but the real gap is 30, because February 2025 has 28 days. And it ignores the year completely. **Lesson: a rule that is "about right" is wrong at exactly the cases the tests check.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is `DAYS[0]` a dummy, so `DAYS[m]` works for `m` from 1 to 12? Yes.
- Does `is_leap` use the full rule (4, 100, 400)? Yes.
- Does the month loop stop **before** `m`? Yes: `month < m`.
- Is the test `gap <= 30`? Yes.
- Do we read each date as one word, not as numbers? Yes, the dashes are part of it.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: the two day numbers of each pass and the verdict.

[[visual:bus-pass-validity-dry-run]]

### What is the time complexity?

The table of 100 years is built once. Each date then costs at most 11 month additions, so the time complexity is `O(t)` overall, with a small constant.

### What is the space complexity?

`O(1)` extra: two small tables of 13 and 101 numbers.

### Interesting observations

- Turning a hard object (a date) into a simple one (a number) makes the comparison trivial. The same trick turns a time `HH:MM` into minutes.
- The leap rule lives in one function, so it is written and checked once.
- The `year_start` table is a running sum, the prefix idea from the arrays chapter.

### Common mistakes

- Forgetting leap years, or using only "divisible by 4".
- Treating every month as 30 days.
- Ignoring the year when the dates are a year apart.
- Using `< 30`, which rejects a pass used on day 30.
- Mixing up `substr(start, length)` in C++ with `substring(start, end)` in Java.

### Edge cases our tests check

Gaps of exactly 30 and 31, passes across 29 February in leap years, passes across New Year, the same date twice, dates years apart with the same day and month, and the first and last days of 2000 to 2099.

### Interview follow-ups

- "Print the last valid day of the pass." Add 30 to the issue day number, then turn the number back into a date by walking the years and the months.
- "Support any year from 1 to 9999." The `year_start` table gets too long; count the leap years before `y` with the formula `(y - 1) / 4 - (y - 1) / 100 + (y - 1) / 400`.

**Reflection links a new idea to an old one: a date is just a mixed-base number, and turning it into one plain number is the same idea as turning a string of digits into an integer.**
