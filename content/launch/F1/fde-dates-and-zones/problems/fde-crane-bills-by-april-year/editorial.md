## Problem

**Count and add up bills by the quarters of a year that begins in April.**

```text
Input
1
{"bills": [{"no": "PN-0410", "date": "2025-04-01", "paise": 900000}, {"no": "PN-0455", "date": "2025-06-30", "paise": 100000}, {"no": "DX-0091", "date": "2026-01-05", "paise": 750000}]}

Output
[{"bills": 2, "paise": 1000000, "quarter": "Q1", "year": "2025-26"}, {"bills": 1, "paise": 750000, "quarter": "Q4", "year": "2025-26"}]
```

The January bill lands in Q4 of 2025-26, the same financial year as the April bills.

## Understand The Problem

- The first three months of a calendar year belong to the financial year before.
- Only quarters with a bill are shown, even when their sum is zero.
- The order comes from the year and the quarter, not from the list.

> **Note:** Ask every customer when their year begins. A company in Dubai often uses January, and one in Singapore may choose any month.

## Coming Up With The Solution

### Example 1: a tea stall that keeps an April year

A bill of 20 February 2027: the month is below 4, so the first year is 2026. Months since April: 10, and 10 // 3 is 3, so it is the fourth quarter. The label is 2026-27.

**Why this example?** It shows both steps: the year moves back, and the quarter is counted from April.

### Brute force

Go through every quarter between the oldest and the newest bill, and look through all bills each time. With 110 years that is 440 walks over the list for a few hundred bills.

### Optimal

Work out the pair (first year, quarter number) from the date itself. Add the count and the paise in a dict under that pair. Sorting the pairs puts the quarters in time order, and the label is made last.

## Writing The Solution

Read the input, call `quarter_bills`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) per case and the extra space is O(n).

Common mistake: Subtracting nothing for January to March. The totals look right in December and go wrong on the first day of January.

**Shift the date to the customer's year first, and only then group.**
