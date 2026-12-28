## Problem

**Turn each typed date into a day number, turning day and month round only when that is needed and helps.**

```text
Input       Output
1           4 36584 36517 -1 -1
5 1 30      1 2 73103
5 1 1900
1 3 2000
12 25 99
30 2 24
29 2 1900
```

The first two rows are real, the third is swapped, and the last two are hopeless, so the sum is 4 + 36584 + 36517 - 2 = 73103.

## Understand The Problem

- A year from 0 to 99 is completed with `pivot`; the year 100 is not, and it is out of range.
- A date that is real both ways is left alone, because nobody can know better.
- `-1` is not a date; it marks a row for a person to look at.

> **Note:** Swapping whenever the month looks wrong is not enough. The turned date must be real as well.

## Coming Up With The Solution

### Example 1: two late entries

Take 2/14/3 with pivot 20. The year becomes 2003. Month 14 is not real, 14 February is. The years before give 103 · 365 + 25 = 37620, January gives 31, and the day less 1 gives 13: the answer is 37664.

**Why this example?** It uses every part: the short year, the swap and the leap years before.

### Brute force

Handle the rows one at a time. That is right, but with 10 million rows a Python loop needs several seconds.

### Optimal

Fix the year column with `where`. Make a `leap` mask and a table of month lengths with a 0 at both ends, so that a clipped bad month has length 0. The helper that checks (day, month) runs twice. Choose the final day and month with `where`, then add 365 for each year, the leap years before, the days before the month and one more after a leap February. Hopeless rows get -1 at the end.

## Writing The Solution

Read the input, call `fix_dates`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · copies) and the extra space is O(n · copies).

Common mistake: Using the month as an index too early. Month 45 stops the program, and month -3 quietly reads a month from the end of the table.

**Compute for every row, then let the masks decide which results count.**
