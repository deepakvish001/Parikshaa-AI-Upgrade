## Problem

**Find the points-weighted mean log chance of the suggested snacks, and how it changes with every weight of the screen.**

```text
Input     Output
1         -2.07944154
2 2 2     -0.50000000 2.00000000
0 0       0.50000000 -2.00000000
0 0
1 2 0 4
3 0 1 2
```

With all weights 0 both chances are 0.5. The two pulls on snack 0 are (2, 4) and (-3, 0), and half their sum is (-0.5, 2).

## Understand The Problem

- A row of `theta` belongs to a snack, a column to one number seen.
- The same snack may come many times in the log, and each time counts.
- Points may be negative: then the suggested snack becomes less likely.

> **Note:** The columns of the gradient sum to zero. Adding the same row to all snacks changes no chance, so the gradient never asks for it.

## Coming Up With The Solution

### Example 1: a hot afternoon

Two snacks with scores 1 and 0, one number seen, 2. The chances are 0.731 and 0.269. Snack 1 was suggested and brought 10 points. The change per score is 10 · (0 - 0.731) = -7.31 and 10 · (1 - 0.269) = 7.31. Times what was seen, the weights get -14.62 and 14.62.

**Why this example?** It shows that an unlikely snack that did well gets a big pull.

### Brute force

Go visitor by visitor, snack by snack, weight by weight. That is right, but 10,000 visitors with 200 snacks and 8 numbers are 16 million steps in slow Python loops.

### Optimal

Write the log chance as the snack's score minus the log of the sum. Its change per score is 1 for the suggested snack, 0 for the others, minus the chance. Fill a table with these numbers times the points; its transpose times `seen`, divided by `n`, is the whole gradient. First take each row's largest score away, so `exp` stays between 0 and 1.

## Writing The Solution

Read the input, call `nudge`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n k d) and the extra space is O(n k).

Common mistake: Working out the chance first and then its log. A chance like exp(-900) becomes 0 and the log is lost. Subtract in the log world and never leave it.

**What happened minus what was expected, times the points: that is the nudge.**
