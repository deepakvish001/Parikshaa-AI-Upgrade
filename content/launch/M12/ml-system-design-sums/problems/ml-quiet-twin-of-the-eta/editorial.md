## Problem

**Read the log of a hidden model and name the first fault, or say it is ready.**

```text
Input                       Output
1                           ZONE 0.166667 150 60.000000 46.000000 1 55.000000
6 300 20 250 30 2
0 0 0 1 1 1
600 900 1200 600 500 2400
660 840 1300 640 540 1500
610 880 1190 700 590 -1
100 120 150 110 130 -1
```

The new model wins overall by 14 seconds, but in zone 1 it loses by 55, more than the allowed 30.

## Understand The Problem

- A late answer is lost for the error, yet its time still counts in the tail.
- Both errors use the same rides, the usable ones.
- The checks have an order: a model that loses answers is not judged on error.

> **Note:** An average can hide a bad zone, and a missing answer can hide a bad ride. That is why the list has five lines and not one.

## Coming Up With The Solution

### Example 1: a wet evening

Four rides: old is off by 10, 10, 10 and 200 seconds, new by 12, 12, 12 and no answer. Old over all four rides is 57.5, so new looks far better with 12. On the three shared rides old is 10, and new is worse.

**Why this example?** The new model skipped the hardest ride and would be praised for it.

### Brute force

Read the log again for each zone. With 30,000 rides and 200 zones that is 6 million steps of plain Python, slow but correct.

### Optimal

Make a mask of the answers that came and one of the usable ones. The tail comes from the first, the errors from the second. Then `np.bincount` adds the difference of the two errors per zone, and a second count gives the size. Zones that are too small get minus infinity, so the first largest value is the right zone. Last, go through the verdicts in order.

## Writing The Solution

Read the input, call `read_shadow`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: Dropping late answers before taking the tail. The slow ones are what the tail is for.

**Compare on the same rides, then look inside the slices.**
