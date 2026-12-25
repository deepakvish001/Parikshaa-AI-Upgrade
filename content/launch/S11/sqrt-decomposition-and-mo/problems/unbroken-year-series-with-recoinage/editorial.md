## Problem

**After exchanges, count the unbroken series of years in a section.**

```text
Input         Output
6 6           2
5 7 6 9 5 2   1
2 1 4         1
2 1 3         1
1 4 8         3
2 1 5
2 2 2
2 4 6
```

In trays 1 to 4 the years are 5, 7, 6 and 9. The years 5, 6, 7 form one series and 9 another.

## Understand The Problem

- Only the different years matter, not how many coins each has.
- A series ends where the next year is missing.
- An exchange changes the row for all later questions.

> **Note:** The number of series is the number of present years whose previous year is absent.

## Coming Up With The Solution

### Example 1: a gap that gets filled

Take years 2 4 6. There are three series. Exchange the 6 for a 3: the years are 2, 4 and 3, and they form one series. The 3 joined the series of 2 and the series of 4, so the count dropped, and the missing 6 removed one more.

**Why this example?** It shows both changes of the count: joining and disappearing.

### Brute force

Build the set of years for every question and count the years whose previous year is missing. That is 30000 trays for each of 30000 questions, too slow.

### Optimal

Keep, for each year, how many coins of it are inside the window. When a count goes from 0 to 1 the series count grows by 1 minus the number of neighbouring years present; from 1 to 0 it falls by the same amount. Answer offline: each question is a triple of left end, right end and number of exchanges before it. Sort by blocks of size n^(2/3) and move all three. An exchange inside the window removes the old year and adds the new one. In Python the sets of years are big integers, one per block of trays, joined with OR.

## Writing The Solution

Read the input, call `seriesCounts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:unbroken-year-series-with-reco-run]]

The time complexity is O(n^(5/3)) and the extra space is O(n + V).

Common mistake: moving time only forward. The sorted order jumps back in time, so every exchange must remember the old year.

**Runs of values change only through the two neighbours.**
