## Problem

**For every two readings next to each other, find how much the level changed for each minute.**

```text
Input                   Output
2                       2.000000 -2.000000 0.000000
4                       -2.000000
0.0 2.0 5.0 6.0
10.00 14.00 8.00 8.00
2
1.0 1.5
3.00 2.00
```

From 10 to 14 is a rise of 4 in 2 minutes, slope 2. From 14 to 8 is a change of -6 in 3 minutes, slope -2. From 8 to 8 nothing changes, slope 0.

## Understand The Problem

- There is one slope less than there are readings.
- The sign matters: above 0 is filling, below 0 is emptying.
- Every change is divided by its own gap in time.

> **Note:** This small sum is where the whole subject of derivatives begins. A derivative is the same slope when the two readings come very close to each other.

## Coming Up With The Solution

### Example 1: a phone's battery

The battery shows 80 at minute 0, 74 at minute 3 and 54 at minute 13. The changes are -6 and -20, the gaps 3 and 10. The slopes are -6 / 3 = -2 and -20 / 10 = -2. The second fall looks bigger, but the battery drains equally fast.

**Why this example?** It shows that the change alone can fool you when the gaps differ.

### Brute force

Walk over the readings and keep the one before in two variables. At each reading divide the two changes. This makes `n - 1` divisions, which is quick for 20,000 readings, so it already passes.

### Optimal

The same sum can be done on whole rows. The row without its first value holds every later reading, and the row without its last value holds every earlier one. Subtract them to get all the changes at once, do it for levels and for times, and divide. NumPy does each step for the whole row, so no loop is written.

## Writing The Solution

Read the input, call `stretch_slopes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Dividing the time change by the level change. That tells how many minutes one unit takes, and it breaks when the level does not change.

**Slope is rise over run, later minus earlier on both sides.**
