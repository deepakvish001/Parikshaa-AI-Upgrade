## Problem

**Count the columns of the chart that have no zero.**

```text
Input    Output
2 3      2
5 0 12
8 30 1
```

The columns are (5, 8), (0, 30) and (12, 1). The middle one has a 0, so 2 days are wet.

## Understand The Problem

- A row is a village and a column is a day.
- One village with 0 mm is enough to reject a day.
- The amount of rain does not matter as long as it is above 0.

> **Note:** The loop order is swapped from the usual one: columns outside, rows inside.

## Coming Up With The Solution

### Example 1: three villages and two days

Rows are (2, 9), (4, 0) and (1, 3). Day 1 has 2, 4 and 1, all positive, so it counts. Day 2 has 9, 0 and 3, so it does not. The answer is 1.

**Why this example?** The dry village is in the middle, so checking only the first or last village fails.

### Brute force

Copy each column into a list and check that its smallest value is above 0. The time is the same, and the lists are extra memory.

### Optimal

For each column set a flag to true. Scan all rows, and set the flag to false on a 0. Add 1 if the flag is still true.

## Writing The Solution

Read the input, call `wetDays`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:rain-in-every-village-days-run]]

The time complexity is O(r · c) and the extra space is O(1).

Common mistake: declaring the flag once outside the column loop, so one dry day spoils all the days after it.

**To ask something about every row of a column, fix the column first.**
