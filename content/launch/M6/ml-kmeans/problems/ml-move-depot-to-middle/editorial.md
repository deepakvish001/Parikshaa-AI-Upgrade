## Problem

**Give each depot the mean of its stalls, and leave a depot without stalls in its place.**

```text
Input     Output
1         0.666667 1.000000
4 3 2     4.000000 6.000000
0 0       9.000000 9.000000
1 0
4 6
1 3
0 0 1 0
1 1
5 5
9 9
```

Three stalls of depot 0 have x values 0, 1, 1 and y values 0, 0, 3, so the mean is (0.666667, 1); depot 2 has no stall and stays at (9, 9).

## Understand The Problem

- `owner` says which depot each stall belongs to; it need not name every depot.
- The mean is taken for each column on its own.
- The old place matters only for a depot without stalls.

> **Note:** The mean is the place with the smallest total of squared distances to the stalls. That is why this move can never make the total worse.

## Coming Up With The Solution

### Example 1: two depots, three stalls

Stalls 2, 5 and 9 with owners 0, 0, 1 and old depots 1 and 8. The sums are 7 and 9, the counts 2 and 1. The new places are 3.5 and 9.

**Why this example?** The first mean is not a whole number, so a whole-number answer array would show 3.

### Brute force

For each depot look through all stalls and average those that match. That reads the whole list `k` times: 50 times 20,000 stalls.

### Optimal

One pass is enough. Add each stall row into the total of its owner and count the owners with `minlength=k`, so idle depots at the end are not lost. Copy the old depots as floats and overwrite only the rows with a count above zero.

## Writing The Solution

Read the input, call `move_depots`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n d + k d) and the extra space is O(k d).

Common mistake: Writing `total[owner] += stalls`. When an owner repeats, NumPy keeps only the last addition; `np.add.at` adds them all.

**Sum and count by owner, divide where there is something to divide.**
