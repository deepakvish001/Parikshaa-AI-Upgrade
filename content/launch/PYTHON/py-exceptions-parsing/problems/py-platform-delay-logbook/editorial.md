## Problem

**How do you turn a messy movement log into counts of faults and totals for each train?**

```text
Input                  Output
5                      good 3 bad 2
09:15 12951 ARR 7      delay 1
09:15 12002 DEP 0      order 1
09:10 12951 DEP 3      12002 1 0 0
09:40 12951 DEP 12     12951 2 19 12
10:00 12002 ARR late
```

Lines 1, 2 and 4 are good. Line 3 says 09:10 after a good line at 09:15, so it is `order`. Line 5 has `late` as delay. Train 12951 has 2 lines, total `7 + 12 = 19`, worst 12.

## Understand The Problem

- The order check compares with the last good line only.
- Two movements in the same minute are fine.
- Train numbers are text of 5 digits, so `00417` keeps its zeros.

> **Note:** `HH:MM` strings with two digits each sort like the times they show.

## Coming Up With The Solution

### Example 1: a bad line that shows a late time

The log reads `08:00 ... ARR 2`, then `22:00 ... ARR x`, then `08:30 ... DEP 4`. The second line is refused for `delay`, so the last good time is still 08:00. The third line is therefore good, and the train has 2 lines with total 6.

**Why this example?** it shows that a refused line must change nothing but its counter.

### Brute force

Store all good lines, then for every train walk the whole list to collect its delays. It is simple, but with 3000 different trains that is nine million steps to repeat what one pass already saw.

### Optimal

A function `parse` checks the first five rules and raises `ValueError` with the reason; the order rule joins in the loop because it needs the last good time. The `except` branch only counts. The `else` branch runs when nothing was raised: it updates the clock and the train's `[count, total, worst]`. At the end, print reasons in the fixed order and trains sorted.

## Writing The Solution

Read the input, call `summarise`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: trusting `int()` for the delay. It accepts `-3`, which is not made of digits only.

**Let bad lines count and good lines act, and never mix the two.**
