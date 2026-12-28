## Problem

**Build a row for each day from past days only, and repair the column that breaks this rule.**

```text
Input            Output
1                2
5 2 2            50.000000 40.000000 47.000000 46.000000
1 3              46.000000 44.000000 48.000000 60.000000
40 44 50 46 60
```

Day 3 has the loads 44 and 50 just before it, so its mean is 47. The starter took 50 and 46, and 46 is the target itself.

## Understand The Problem

- A row may hold only what is known on the evening before its day.
- The first row is on day `max(max(lags), window)`.
- Lag columns keep the order in which `lags` came.

> **Note:** A test on old records cannot show this mistake by a bad score. It shows it by a score that is too good.

## Coming Up With The Solution

### Example 1: a small water pump

Loads 6, 8, 13, 9 with one lag of 1 and a window of 2. Day 2 gets the lag 8, the mean of 6 and 8, which is 7, and the target 13. Day 3 gets the lag 13, the mean of 8 and 13, which is 10.5, and the target 9.

**Why this example?** Day 2 has a jump. A mean of 10.5 in its row would already tell half of it.

### Brute force

For each day add up the window again. With 8,000 days and 200 days in a window that is 1.6 million additions, slow in a plain loop but correct.

### Optimal

Let `total[i]` be the sum of the first `i` loads. Days `t - w` to `t - 1` sum to `total[t] - total[t - w]`. The starter used `total[t + 1] - total[t + 1 - w]`, which moves the window one day forward, on to the target. With an array of all days, one indexing step gives every row at once.

## Writing The Solution

Read the input, call `power_table`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n k) and the extra space is O(n k).

Common mistake: Starting at the largest lag alone. When the window is longer, a negative index wraps round to the end of the series and brings in the future without any error.

**If you could not have written the number down the evening before, it does not belong in the row.**
