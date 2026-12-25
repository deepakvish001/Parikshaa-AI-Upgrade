## Problem

**How many paid car-minutes lie in each asked range, when every stay begins with free minutes?**

```text
Input       Output
1           30
2 3 5       9
0 10        0
20 30
0 12 40
100 18 50
```

The paid parts are 5 to 20 and 15 to 30. The range 12 to 18 cuts 6 minutes from the first and 3 from the second.

## Understand The Problem

- Paid time of a car is from `come + g` to `go`, and empty if that is not later.
- Cars add up, so overlapping cars count each on their own.

> **Note:** throw away the empty stays before sorting.

## Coming Up With The Solution

### Example 1: before and after

Paid stays 2 to 6 and 4 to 5. Before minute 5 there are `(5 - 2) + (5 - 4) = 4` minutes, since no stay with end below 5 exists. Before minute 8 the starts give `6 + 4 = 10` and the ends take back `2 + 3 = 5`. So the range 5 to 8 has `5 - 4 = 1` minute.

**Why this example?** it shows that one answer is a difference of two totals.

### Brute force

Check every car for every question. That is `25000 × 25000 = 6 * 10^8` steps, far beyond the time limit.

### Optimal

Before time `x`, a stay gives `x - start` if it started, minus `x - end` if it also ended. Summed over all stays, the first part is `k * x` minus the sum of the `k` starts below `x`; `k` comes from `np.searchsorted` and the sum from a prefix array. The ends work the same way. Starts and ends can be sorted separately, because the formula never needs to know which belongs to which. The answer is the total before `b` minus the total before `a`.

## Writing The Solution

Read the input, call `paid_minutes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O((n + q) log n) and the extra space is O(n + q).

Common mistake: keeping stays shorter than `g`, which gives negative lengths.

**Turn each range into two "everything before x" questions, then binary search them all together.**
