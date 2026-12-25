## Problem

**How many typed entries are not real dates, and what are the real ones in calendar order?**

```text
Input        Output
2            1 2024-01-02 2024-03-09 2024-03-15
4            2 NONE
15/03/2024
02/01/2024
31/04/2024
09/03/2024
2
31-31-2024
pending
```

At the first counter `31/04/2024` does not exist, so the bad count is 1 and the other three come out by date. At the second counter nothing matches the form, so it prints `2 NONE`.

## Understand The Problem

- The form is fixed: day first, then month, then a 4 digit year.
- A date that looks fine can still not exist.
- The order asked is calendar order, not the order of the text.

> **Note:** one column can hold good and bad values together.

## Coming Up With The Solution

### Example 1: a counter with three slips

Take `5/3/2024`, `40/1/2024` and `2/11/2023`. With the format, the first is 5 March 2024, the second has no day 40 and becomes `NaT`, and the third is 2 November 2023. One entry is bad. After sorting, November 2023 comes before March 2024.

**Why this example?** the first entry could also be read as 3 May, and the sorted text would put `2/11/2023` first for the wrong reason.

### Brute force

Split every entry at `/`, check that there are three number parts of the right lengths, and try to build a date. It works and costs `O(k log k)` with the sort, but the checks are many lines and easy to get wrong.

### Optimal

`pd.to_datetime` with `format="%d/%m/%Y"` checks the form and the calendar for the whole column at once. `errors="coerce"` turns each failure into `NaT` instead of stopping the program. `isna().sum()` counts the failures, `dropna()` removes them, `sort_values()` orders real dates, and `dt.strftime` makes the text for printing.

## Writing The Solution

Read the input, call `check_dates`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k log k) and the extra space is O(k).

Common mistake: leaving out the format. pandas then guesses it from the first value, and `05/03/2024` can silently become 3 May.

**Always tell pandas the date format when you know it.**
