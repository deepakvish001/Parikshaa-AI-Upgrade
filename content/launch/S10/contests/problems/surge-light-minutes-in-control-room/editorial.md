## Problem

**Count the minutes with at least `k` orders in the last `w` minutes, and the stretches they form.**

```text
Input         Output
5 5 2         5 1
1 2 4 20 30
```

The pairs (1, 2) and (2, 4) light minutes 2 to 5 and 4 to 6. The other pairs are more than 4 minutes apart and light nothing. The union is 2 to 6.

## Understand The Problem

- The window of minute `m` is `m - w + 1` to `m`, so an order at `t` is seen for minutes `t` to `t + w - 1`.
- Minutes are counted once, however many orders are inside.
- Ranges that touch belong to one stretch.

> **Note:** The answer can be near two billion.

## Coming Up With The Solution

### Example 1: two groups that overlap

Take `w = 10`, `k = 3` and orders at 0, 3, 5, 6. The first three are together from minute 5 to 9. Orders 3, 5, 6 are together from 6 to 12. The union is minutes 5 to 12: 8 minutes, one stretch.

**Why this example?** It shows that adding the two lengths, 5 and 7, would count minutes 6 to 9 twice.

### Brute force

Walk over every minute and count the orders in its window. With times up to a billion this is hopeless.

### Optimal

At least `k` orders are inside at minute `m` exactly when some `k` orders in a row of the sorted list are all inside. Orders `i - k + 1` to `i` are all inside for `times[i] ≤ m < times[i-k+1] + w`, and there is no such minute if the start is not smaller than the end. As `i` grows, both ends never move left. So keep the end of the last range: a new range that starts after it opens a new stretch and adds its full length, otherwise it adds only the part beyond the old end.

## Writing The Solution

Read the input, call `surgeReport`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:surge-light-minutes-in-control-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: adding every range in full, or opening a new stretch when two ranges only touch.

**When the timeline is huge, work with the ranges the events create, not with the minutes.**
