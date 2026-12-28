## Problem

**From one old log, estimate three ways how many stars each new menu would get, and choose the best by the third.**

```text
Input       Output
1           8.250000 4.714286 5.250000
4 2 2 2     4.687500 3.658537 3.375000
1 1 0.5 4   1
1 2 0.5 1
2 1 0.8 2
2 2 0.2 5
3 2
2 4
1 0
0 1
0.5 0.5
0.5 0.5
```

Menu 1 puts all its chance on snacks that scored high, and its rows weigh 2 and 5. The plain estimate 8.25 is even above 5 stars; the third one says 5.25 and still beats 3.375.

## Understand The Problem

- The old chance in a row belongs to the snack that was shown.
- A weight of 0 means the new menu would never show that snack there.
- The guess part is taken for the period of every logged row, so busy periods count more.

> **Note:** If the guess is perfect, the correction averages to 0. If the old chances are right, the correction repairs a bad guess. One of the two is enough on average.

## Coming Up With The Solution

### Example 1: two rows of one period

Snack 1 was shown with chance 0.5 and got 4; snack 2 with chance 0.5 and got 2. A menu shows snack 1 with 0.75. The weights are 1.5 and 0.5. A = (6 + 1)/2 = 3.5 and B = 7/2 = 3.5. With both guesses 3, C = 3 + (1.5·1 − 0.5·1)/2 = 3.5.

**Why this example?** All chances are balanced here, so the three agree; in a real log they drift apart.

### Brute force

For each menu and row, add up the guesses of all snacks again. With 40 menus, 30,000 rows and 20 snacks that is 24 million steps.

### Optimal

`menus[:, period, snack]` gives every needed chance at once with shape (M, n). Divide by `p`, and sums along the rows give A and B; guard the zero sum. The expected guess has one value for each menu and period, so work it out once and look it up. The average of that plus the weighted error is C.

## Writing The Solution

Read the input, call `judge_menus`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(nM + MXS) and the extra space is O(nM).

Common mistake: Averaging the expected guess over the periods instead of over the logged rows.

**Weigh what you saw, guess what you did not, and correct the guess where you can check it.**
