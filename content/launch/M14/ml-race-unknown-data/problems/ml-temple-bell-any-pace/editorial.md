## Problem

**Name the bell tune of each new recording although every ringer has another, changing pace.**

```text
Input                                                                                                                                                                              Output
1                                                                                                                                                                                  0 1
7004 0 2 1 2
0 0.04 1.94 1.46 1.26 0.88 0.71 0.62 0.39 0.42 0.33 5.41 3.83 2.93 2.14 1.66 1.21 0.97 3.49 2.60 1.97 1.43 1.04 0.76 0.47 7.73 5.82 4.40 3.31 2.57 2.02 1.50 1.12 0.02
1 0.02 1.96 1.54 1.24 1.00 0.65 0.61 0.49 0.35 0.24 7.01 5.32 3.93 3.05 2.21 1.73 1.28 0.94 5.37 4.13 3.07 2.35 1.77 1.48 1.01 0.83 3.86 2.90 2.07 1.51 1.14 0.84 0.71 0.48 0.06
-0.03 1.92 1.49 1.11 0.83 0.62 0.50 0.34 0.27 5.36 4.05 3.04 2.26 1.67 1.28 0.88 0.74 3.92 2.98 2.28 1.77 1.36 0.99 0.82 0.54 7.56 5.74 4.45 3.39 2.57 1.99 1.56 1.17 0.94 0.05
0.03 1.84 1.59 1.13 0.78 0.60 0.53 0.34 0.23 7.24 5.46 4.16 3.17 2.36 1.86 1.43 1.05 5.19 3.94 2.91 2.17 1.61 1.31 0.98 0.79 3.79 2.77 2.05 1.64 1.23 0.89 0.60 0.56 -0.01
```

Both new rows follow the strike order of the tune printed for them. Only the number of moments per strike differs.

## Understand The Problem

- The two receipt numbers of a ticket say nothing about the tunes.
- All tunes of a case hold the same strikes; only the order tells them apart.
- A far phone makes the whole recording softer, not the tune different.

> **Note:** One pair of recordings needs a table of about 60 by 60 cells. With 100 recordings and 32 named ones, that is over ten million cells, more than a second of plain Python for one case.

## Coming Up With The Solution

### Example 1: two short rows

Take a = 1, 5, 2 and b = 1, 1, 5, 2. Moment by moment, 5 meets 1 and the gap is large. If the first 1 of a may meet both 1s of b, then 5 meets 5 and 2 meets 2: cost 0.

**Why this example?** It shows that waiting for a slower ringer costs nothing when the loudness agrees.

### Brute force

Take one pair at a time and fill its table with two Python loops. It names nearly every recording the same way, but the largest files take almost the whole time limit.

### Optimal

Subtract each recording's mean and divide by its spread, so the phone's distance no longer matters. Then the best cost of cell (i, j) is its squared difference plus the smallest of the three cells before it. All pairs use the same cell order, so one NumPy step fills cell (i, j) for every pair. Shorter recordings read their answer at their own last cell. The cheapest named partner gives the name.

## Writing The Solution

Read the input, call `name_tunes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(L^2) array steps, each over q * k * per pairs and the extra space is O(L * q * k * per).

Common mistake: Stretching all recordings evenly to one length. That repairs a slow ringer, but not one who slows down in the middle.

**When time bends, compare along the best path and not along the clock.**
