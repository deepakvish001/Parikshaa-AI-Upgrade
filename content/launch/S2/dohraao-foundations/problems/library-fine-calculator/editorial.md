## Problem

**Each loan has an issue date and a return date as `DD-MM-YYYY`. The first 14 days are free, days 15 to 30 cost ₹2 each, and every day from day 31 on costs ₹5. Count the days between the two dates, with leap years, and print the fine of every loan.**

```text
Input                    Output
4                        0
01-03-2024 10-03-2024    10
01-03-2024 20-03-2024    107
20-02-2024 05-04-2024    0
15-01-2024 29-01-2024
```

The first book was kept 9 days, inside the free 14. The second was kept 19 days: 5 late days at ₹2 is ₹10. The third was kept 45 days because February 2024 has 29 days: 16 days at ₹2 and 15 days at ₹5, `32 + 75 = 107`. The last was kept exactly 14 days, so it is free.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later. This chapter asks for Polya's four steps on every problem: understand, plan, code, check. We start with step one.

> **Note:** This is a revision problem, so the statement does not name the tool. It is really **two** small problems glued together: "how many days between two dates?" and "what is the fine for that many days?". When a story has two questions, plan two functions.

Let's break the statement into its **key parts**:

- The days of a loan are counted **from** the issue date **to** the return date. The issue day is **not** a borrowed day: `01-03` to `10-03` is 9 days. This is important.
- Days 1 to 14 are **free**.
- Days 15 to 30 cost **₹2** each. That is **16 days**, not 15.
- Every day from day 31 on costs **₹5**.
- February has **29 days** in a leap year.
- There are `t` separate loans.

We write the whole program ourselves, so let's write its shape first:

```cpp
int dayNumber(string date) {
    // the number of days from 01-01-2000 to this date
}

int fineFor(int borrowed) {
    // 14 free days, then 2 rupees for days 15..30, then 5 rupees a day
}

int main() {
    // read t
    // for each loan: borrowed = dayNumber(return) - dayNumber(issue)
    //     print fineFor(borrowed)
    return 0;
}
```

We do not know the bodies yet, but the shape already splits the problem in two.

### Questions about the loans

- How many? **Up to `2·10^4`.**
- Can a book come back on the day it was issued? **Yes**: 0 days, no fine.
- Can a loan cross a month end, a year end, or a 29 February? **Yes**, all three.

### Questions about the dates

- What is the format? Always **`DD-MM-YYYY`**, with leading zeros: `05-04-2024`.
- Which years? **2000 to 2099.** In this range, a year is a leap year exactly when it divides by 4. The full rule also says "not when it divides by 100, unless it divides by 400", and 2000 passes it, so the full rule gives the same answer here.
- Is every date real? **Yes**, there is no `31-04`. And the return date is never before the issue date.
- What is the longest loan? From `01-01-2000` to `31-12-2099`: **36524 days**.

### Questions about the fine

- The largest fine: `36524 - 14 = 36510` late days, so `16 · 2 + 36494 · 5 = 182502` rupees. That fits easily in an `int`.
- One number per loan, in the input order.

> **Note:** Write the fine rule as a table before coding: "days 1–14: 0, days 15–30: 2, days 31+: 5". Then count the rows of the middle part: `30 - 15 + 1 = 16`. Counting the days of a range is where off-by-one bugs are born.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

This is step two of Polya: the plan. Let's look at a few examples first.

```text
01-03-2024 20-03-2024   ->  19 days  ->  5 late days * 2  =  10
```

**Why this example?** It is inside one month, so the days are just `20 - 1 = 19`. Only the ₹2 part of the fine is used.

```text
20-02-2024 05-04-2024   ->  45 days  ->  16 * 2 + 15 * 5  =  107
```

**Why this example?** It crosses a 29 February and two month ends, and it uses both prices. Without the leap day the answer would be 102.

```text
15-01-2024 29-01-2024   ->  14 days  ->  0
```

**Why this example?** Exactly 14 days: the last free day. Counting the issue day as a borrowed day would make it 15 days and a fine of ₹2.

We will use the leap-year example for our hand run of the day count, because it is the one where the calendar matters.

Some observations:

- The fine depends **only on the number of days**, not on the dates. So once we have the days, the fine is a small formula.
- Subtracting two dates is hard, but **subtracting two numbers is easy**. If every date gets a number, "days since some fixed starting day", the loan is just the difference.
- The fixed starting day can be anything before every date. `01-01-2000` is natural here.
- To count the days from `01-01-2000` to a date, add the whole years before it, then the whole months before it in its own year, then the days before it in its own month.

### Brute force

The story suggests a plan: start at the issue date and walk the calendar one day at a time until we reach the return date. Each step adds the fine of that day: 0 for days 1 to 14, ₹2 for days 15 to 30, ₹5 after that.

```python
while (y, m, d) < end:
    d += 1
    if d > month_length(m, y):
        d, m = 1, m + 1
        if m > 12:
            m, y = 1, y + 1
    day += 1
    if day > 30:
        fine += 5
    elif day > 14:
        fine += 2
```

It is correct, and it is a fine checker, because each step is easy to trust. But a loan can last 36524 days, and with `2·10^4` loans that is up to `7·10^8` steps: too slow.

### Optimal

Let's use the observations. First the **day number**:

```python
def day_number(text):
    dd, mm, yyyy = int(text[0:2]), int(text[3:5]), int(text[6:10])
    days = 0
    for y in range(2000, yyyy):
        days += 366 if is_leap(y) else 365
    for m in range(1, mm):
        days += MONTH_DAYS[m - 1]
        if m == 2 and is_leap(yyyy):
            days += 1
    return days + dd - 1
```

Three parts: the years before `yyyy`, the months before `mm` in `yyyy` (adding the leap day only when February of **this** year is one of them), and `dd - 1` days of the current month. So `01-01-2000` gets 0 and `02-01-2000` gets 1.

Then the **fine**, a piecewise formula:

```python
def fine_for(borrowed):
    late = borrowed - 14
    if late <= 0:
        return 0
    cheap = min(late, 16)
    return 2 * cheap + 5 * (late - cheap)
```

The first 16 late days are the cheap ones (days 15 to 30); every late day after them costs 5. And the loan is `borrowed = day_number(return) - day_number(issue)`.

Let's run it by hand on `20-02-2024 05-04-2024`, starting with the issue date.

**`day_number("20-02-2024")`:**

- Years 2000 to 2023: 24 years. The leap years among them are 2000, 2004, 2008, 2012, 2016 and 2020, six of them. So `24 · 365 + 6 = 8766` days.
- Months before February in 2024: January, 31 days. Total `8797`.
- Days before the 20th: 19. Total `8816`.

**`day_number("05-04-2024")`:**

- The same 8766 days for the years.
- Months before April: January 31, February 28 + 1 (2024 is a leap year), March 31. That is 91. Total `8857`.
- Days before the 5th: 4. Total `8861`.

So `borrowed = 8861 - 8816 = 45` days. Now the fine: `late = 45 - 14 = 31`, `cheap = min(31, 16) = 16`, fine `= 2 · 16 + 5 · (31 - 16) = 32 + 75 = 107`. That is the expected answer.

A sanity check on the easy loan `01-03-2024 20-03-2024`: both dates share the years and the months, so `borrowed = (20 - 1) - (1 - 1) = 19`, and the fine is `2 · 5 = 10`.

> **Note:** Notice that the `- 1` in `dd - 1` cancels when we subtract two day numbers. So does the choice of `01-01-2000` as day 0. Only **differences** matter, so any fixed start works, as long as both dates use the same one.

Let's recap what we found:

1. A day number turns every date into "days since `01-01-2000`".
2. The loan is the difference of two day numbers, which already leaves out the issue day.
3. The fine is 0 up to 14 days, then 2 for each of the next 16 days, then 5 for every day after.
4. Leap years add one day, only to the February of that year.

Now the wrong turns, because each one is a real mistake.

**Wrong turn 1: no leap years.** If every year has 365 days and February always 28, the third loan is 44 days, and the fine is `32 + 5 · 14 = 102` instead of 107. Any loan that covers a 29 February is one day short. **Lesson: dates are full of special cases; list them (month lengths, leap years) before writing the function.**

**Wrong turn 2: counting the issue day.** Writing `return - issue + 1` feels natural, because "from the 1st to the 10th" sounds like 10 days. But the statement says 9. The fourth loan becomes 15 days and pays ₹2 instead of nothing. **Lesson: when you count days, nights or fence posts, check the rule on the smallest example in the statement.**

**Wrong turn 3: ₹5 from day 15.** Some solutions charge `5 · late` for every late day. The second loan then pays ₹25 instead of ₹10. **Lesson: a piecewise rule needs every piece. Test one value in each piece.**

**Wrong turn 4: 15 cheap days instead of 16.** "Days 15 to 30" is `30 - 15 + 1 = 16` days. With `min(late, 15)` a loan of 30 days pays `2 · 15 + 5 · 1 = 35` instead of `2 · 16 = 32`. Our tests have loans of exactly 29, 30, 31 and 32 days.

**Wrong turn 5: the leap day in the wrong place.** Adding the 29 February of the current year whenever the year is a leap year, also for a date in January, gives a January date one day too many. The leap day belongs only to dates **after** February.

## Writing The Solution

This is step three: code. If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `day_number` add the years from 2000 up to `yyyy - 1`, not `yyyy`? Yes.
- Is the leap day added only when February is one of the months **before** `mm`? Yes: `m == 2 && isLeap(yyyy)` inside the month loop.
- Is `borrowed` the plain difference, with no `+ 1`? Yes.
- Is the cheap part `min(late, 16)`? Yes, 16 days.
- Is the date cut into parts by position? Yes: characters 0–1 are the day, 3–4 the month and 6–9 the year: `substr` in C++, `substring` in Java, slices in Python. In C, `scanf("%d-%d-%d", ...)` reads the three numbers around the dashes.
- Does an `int` hold everything? Yes, the largest day number is 36524 and the largest fine is 182502.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

This is step four: check. Let's watch the code on the first sample: the day count of each loan, then its fine.

[[visual:library-fine-calculator-dry-run]]

### What is the time complexity?

Each `day_number` call loops over at most 99 years and 11 months, so it is `O(100)` per date. With two dates per loan, the time complexity is `O(t · 112)`, about `4.5·10^6` simple steps for `2·10^4` loans. Precomputing the day number of every 1 January once would make it `O(12)` per date, but it is not needed.

### What is the space complexity?

`O(1)`: a table of 12 month lengths and a few numbers. Loans are answered one by one.

### Interesting observations

- The **day number** is the same trick as turning `HH:MM` into minutes in the railway problem: change a mixed unit into a single count, and differences become subtraction.
- Splitting the work into `dayNumber` and `fineFor` made each part testable alone. The functions chapter's lesson, "one function, one job", pays off most in problems like this.
- The fine for `L` late days grows by 2 per day up to `L = 16` and by 5 per day after it. Drawn as a graph it is two straight lines with a bend at 16, which is why one value on each side of the bend is the right test.
- The day number also gives the **day of the week** for free: two dates whose day numbers differ by a multiple of 7 fall on the same weekday.

> **Note:** A mistake diary works best with the exact input that broke your code. "Forgot leap years" is good; "`20-02-2024 05-04-2024` gave 102, the answer is 107" is better, because you can run it again after the fix.

### Common mistakes

- Ignoring leap years.
- Counting the issue day, `+ 1`.
- Charging ₹5 from day 15.
- 15 cheap days instead of 16.
- Adding the leap day for dates in January or February of a leap year.
- Cutting the date at the wrong positions, for example reading the year from position 5.

### How can we test it ourselves?

The day-by-day walk is a perfect checker for short and medium loans. Most languages also have a date library (Python's `datetime`, for one) that can subtract two dates; use it to check `dayNumber` on many random dates, but write your own function in the solution, because the point is to understand the calendar. Pick loans of exactly 13, 14, 15, 16, 29, 30, 31 and 32 days, loans across 29 February, and loans across 31 December.

### Edge cases our tests check

A book returned on the day of issue, loans of exactly 14 days and the days around 30, loans across 29 February in leap years such as 2000 and 2024, loans across 31 December, loans that start or end on 29 February, the longest loan from `01-01-2000` to `31-12-2099`, and `2·10^4` loans in one input.

### Interview follow-ups

- "The fine is capped at ₹500." `min(fineFor(borrowed), 500)`: one more piece in the rule.
- "Sundays are not counted." With day numbers, the weekday of a date is known from its number modulo 7, so count the Sundays inside the loan and subtract them.
- "Years can go up to 2400." Then 2100, 2200 and 2300 are **not** leap years, and our full `isLeap` rule already handles it. A loop over 400 years per date is still fast; a table of year starts makes it faster.
- "Print the return date for a given issue date and number of days." Go the other way: from a day number back to `DD-MM-YYYY`, subtracting whole years and then whole months.

**Reflection links a new idea to an old one: turning a date into one number is the same move as turning `HH:MM` into minutes, and two small functions from the functions chapter, one for days and one for the fine, keep each rule simple enough to check by hand.**
