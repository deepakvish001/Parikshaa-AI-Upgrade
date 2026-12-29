## Problem

**Turn a spreadsheet's day counts back into dates and times.**

```text
Input                                                     Output
1                                                         ["2024-01-01", "2024-01-02", "2024-01-01 18:00", "2026-03-04", null]
{"cells": [45292, 45293, 45292.75, "2026-03-04", null]}
```

`45292` is the known day, `45293` the next one, and `0.75` of a day is 18:00.

## Understand The Problem

- One cell with a known date fixes the whole column.
- A number may arrive as a number or as text.
- Words such as `not yet` are news from the yard, so they are kept.

> **Note:** Some old sheets start their count four years later. That is why you ask what one cell shows, and do not trust a constant from memory.

## Coming Up With The Solution

### Example 1: the hire book of a small tent house

Take 45294.041667. Times 1440 it is 65223420.0005 minutes, rounded 65223420. That is 45294 days and 60 minutes: 3 January 2024 at 01:00.

**Why this example?** The time was typed as 01:00, and the tiny rest comes from storing it with six digits.

### Brute force

Use exact fractions, add half a minute, and cut. It is right, but heavier than the job needs.

### Optimal

Multiply by 1440 and round once. Then divide by 1440: the quotient is the day count, the rest is the minute of the day. The day count minus 45292 is added to 1 January 2024.

## Writing The Solution

Read the input, call `read_handovers`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) per case and the extra space is O(n).

Common mistake: Taking the day from the unrounded number and the time from the rounded one. A handover at the very end of a day then goes back by 24 hours.

**Round once, on the smallest unit, and split afterwards.**
