## Problem

**Split a contract into months counted from its first day, and price each one.**

```text
Input
1
{"start": "2026-04-10", "last": "2026-06-24", "rates": [{"from": "2026-04-01", "paise": 9000000}]}

Output
[{"from": "2026-04-10", "paise": 9000000, "to": "2026-05-09"}, {"from": "2026-05-10", "paise": 9000000, "to": "2026-06-09"}, {"from": "2026-06-10", "paise": 4500000, "to": "2026-06-24"}]
```

Two whole months, and then 15 of 30 days for half the rate.

## Understand The Problem

- The first day of each month comes from `start`, not from the month before.
- A start on the last day of a month means "the last day", not a number.
- The rate is fixed on the first day of a month.

> **Note:** Contracts differ on these rules. Ask for one with a start on the 31st and work through its first three bills with the accountant.

## Coming Up With The Solution

### Example 1: a piano rented to a music school

From 31 May at 3000 a month until 15 July. Months begin on 31 May, 30 June and 31 July. The first is whole, 3000. The second has 31 days, and 16 are used: 48000 / 31 is 1548.4, so 1548.

**Why this example?** The first day changes its number, and still each month is right.

### Brute force

Walk day by day and ask whether a new month begins today. Ten years are 3650 questions, only to find 120 first days.

### Optimal

A helper turns month number `i` into a date: add `i` to the month of `start`, then use the last day of that month, or the day number cut to it. Take the next first day to know the full length, and count the days up to it or up to `last`.

## Writing The Solution

Read the input, call `rent_bills`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m · r) per case, for m months and r rates and the extra space is O(m).

Common mistake: Adding a month to the last result. One February moves the whole rest of the contract, and only the customer notices.

**Keep the first date as the anchor, and count every month from it.**
