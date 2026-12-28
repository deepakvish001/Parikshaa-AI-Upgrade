## Problem

**Pick `k` stalls one after another, where a stall's chance grows with its squared distance to the nearest depot.**

```text
Input       Output
2           0 3
4 2 2       26
0 0         2 0
3 4         0
0 1
6 8
0 5000
3 1 2
7
7
7
9999 2000
```

From stall 0 the far stall 3 holds 100 of the 126 weight, so the middle of the strip lands in it.

## Understand The Problem

- A chosen stall has weight 0, so it cannot be drawn again while some weight is left.
- `u` is in ten-thousandths, which keeps every comparison in whole numbers.
- The running sum must be strictly above the target.

> **Note:** Taking always the farthest stall looks similar, but one lonely stall far outside the town would then surely become a depot. Drawing by weight only makes it likely.

## Coming Up With The Solution

### Example 1: three stalls on a road

Stalls at 0, 1 and 4, first depot at 0, `u` = 500. The weights are 0, 1, 16 and the total is 17. The target is 0.05 times 17 = 0.85. The running sum is 0, then 1, which is above it: stall 1 is next, although stall 2 was far more likely.

**Why this example?** It shows that the farthest stall is only the likely choice, not the certain one.

### Brute force

Measure every stall against all depots chosen so far, for each new depot. With 20,000 stalls and 60 depots that is about 35 million distances, too slow in plain Python.

### Optimal

The nearest depot changes only if the newest one is nearer. So keep the weights and take the minimum with the distance to the newest depot. A cumulative sum and a search from the right side find the next index.

## Writing The Solution

Read the input, call `first_depots`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n k d) and the extra space is O(n).

Common mistake: Searching with "at least" instead of "strictly above". With `u` = 0 this lands on a stall of weight 0.

**Keep the smallest distance, update it with the newest centre, and draw on the running sum.**
