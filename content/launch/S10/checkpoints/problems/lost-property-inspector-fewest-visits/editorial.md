## Problem

**Find the fewest visit days that see every item, and count such sets.**

```text
Input   Output
3       2 4
1 3
2 5
6 7
```

Items 1 and 2 share days 2 and 3, and item 3 is apart on days 6 and 7. So there are 2 · 2 = 4 sets.

## Understand The Problem

- An item is seen if some chosen day is inside its stay.
- We count sets of days, not ways of matching items to days.
- Virtual days 0 and end + 1 close the chain.

> **Note:** Counting is modulo 1000000007, but the number of visits is not.

## Coming Up With The Solution

### Example 1: visits that are tied together

Take stays [1,2], [2,3], [3,4]. Two visits are needed. The sets are {1,3}, {2,3} and {2,4}: 3 sets, although each visit has two possible days.

**Why this example?** The choice of the second day depends on the first, so multiplying ranges is wrong.

### Brute force

Try all sets of days by size. With 300000 days this is hopeless.

### Optimal

Read a chosen set from left to right. Day `y` may come right after `x` only if no item lies strictly between them, so `x` is at least `low`, the largest start among items ended before `y`. The fewest visits ending at a day never decreases as the day grows. So the best previous days are exactly those from `low` while the value equals `fewest[low]`: one block. A pointer finds its end and prefix sums add its ways. Both `low` and the pointer only move forward.

## Writing The Solution

Read the input, call `planVisits`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:lost-property-inspector-fewest-run]]

The time complexity is O(n + D), D is the last day and the extra space is O(D).

Common mistake: multiplying the freedom of each greedy visit.

**Count chains of chosen points, and check only neighbours.**
