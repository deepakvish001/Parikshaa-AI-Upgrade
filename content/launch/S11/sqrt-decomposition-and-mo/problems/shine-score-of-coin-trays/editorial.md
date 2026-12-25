## Problem

**For each section, find the largest h such that at least h years have at least h coins in it.**

```text
Input             Output
8 4               2
5 5 7 5 7 7 2 2   1
1 8               2
1 3               1
2 6
7 8
```

Trays 1 to 8 hold three coins of year 5, three of year 7 and two of year 2. For h = 2 all three years qualify. For h = 3 only two years do, so the score is 2.

## Understand The Problem

- Only the coins inside trays `l` to `r` count.
- A year may have far more than h coins; it still counts as one year.
- A section has at least one coin, so the score is at least 1.

> **Note:** The score can never pass √n, since h years with h coins need h · h coins.

## Coming Up With The Solution

### Example 1: a section that loses one coin

Take coins of years 1 1 1 2 2 2 3 3 3. Every year has 3 coins, so h = 3. Remove the last tray: year 3 has 2 coins. Now only two years have 3 coins, so h = 2.

**Why this example?** One coin that leaves changes one number of the table, and h moves down by one step.

### Brute force

For every section, count the years and sort the counts. One question costs n log n, about a billion steps for the largest input.

### Optimal

Answer all sections offline in Mo order: by block of l, then by r, alternating the direction of r. Keep `have[y]`, the coins of year y in the window, and `atLeast[c]`, the number of years with at least c coins. A coin that enters raises `have[y]` to c and adds 1 to `atLeast[c]`. A coin that leaves takes 1 from `atLeast` at the old count. The table only falls as c grows, so keep h: step up while `atLeast[h + 1] ≥ h + 1`, and step down while `atLeast[h] < h`. The steps for one section are never more than the coins that moved, plus a few.

## Writing The Solution

Read the input, call `shineScores`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:shine-score-of-coin-trays-run]]

The time complexity is O((n + q) · √q) and the extra space is O(n + q).

Common mistake: moving h by only one step for a section. Many coins can move between two sections.

**When a count changes by one, a table of "at least c" changes in one place.**
