## Problem

**Say what a month will cost, and when it passes the budget, from the first seven days.**

```text
Input
1
{"start": "2027-01-04", "spent": [400, 380, 390, 410, 420, 600, 900], "holidays": [], "month": "2027-02", "budget": 15000}

Output
{"bill": 14000, "over_on": null}
```

February 2027 holds each weekday exactly four times, so four weeks of 3500 give 14000.

## Understand The Problem

- Months differ: 31 days that begin on a Saturday hold five Saturdays, Sundays and Mondays.
- The launch month is short, and comparing it with a full month would frighten or calm the customer for no reason.
- `over_on` needs the running total in the order of dates, not only the sum.

> **Note:** Give the finance head the number together with its basis: "from one week, holidays as Sundays". Forecast again when there are four weeks.

## Coming Up With The Solution

### Example 1: a week with one holiday

Normal days cost 10, 12 and 14, a Thursday holiday 40, Sunday 40. A normal Thursday then gets (10 + 12 + 14) / 3 = 12. The coming holiday gets 40.

**Why this example?** The same date rule works in both directions: a holiday is taken out of the pattern and put back where one comes.

### Brute force

Write out all the dates, search the seven days for each, and add up every running total from the first day. It is right, only wordy, and it adds the same days again and again.

### Optimal

First build the table of normal weekdays and fill its gaps with the average. Then walk through the month once. Each day takes the first rule that fits, the total grows, and the first day above the budget is kept.

## Writing The Solution

Read the input, call `forecast`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m) per case and the extra space is O(1).

Common mistake: Multiplying the average day by the length of the month. It agrees in a plain February and is wrong as soon as a month has five Sundays or a holiday.

**Forecast the calendar you will really meet, not an average month.**
