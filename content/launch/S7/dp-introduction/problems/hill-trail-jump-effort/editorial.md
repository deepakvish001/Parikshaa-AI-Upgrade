## Problem

**Find the least total height difference to walk from camp 1 to camp n.**

```text
Input                    Output
6 2                      40
100 140 110 130 95 120
```

The best efforts of the six camps are 0, 40, 10, 30, 25 and 40, so the group needs 40.

## Understand The Problem

- A day moves forward by 1 to k camps.
- Camps that are passed do not add effort.
- Only the heights at the start and end of each day count.

> **Note:** The same table as a cheapest path with two choices, now with k choices for every cell.

## Coming Up With The Solution

### Example 1: four camps with k = 2

Heights 5, 9, 6, 8. Camp 1 is 0. Camp 2 is 4. Camp 3 is the smaller of 0 + 1 and 4 + 3, so 1. Camp 4 is the smaller of 4 + 1 and 1 + 2, so 3.

**Why this example?** The best way to camp 4 goes through camp 3, not straight from camp 2.

### Brute force

Try every possible length for every day. The number of walks grows exponentially, so it only works for a handful of camps.

### Optimal

The last day came from one of the k camps before camp i. Its effort is that camp's best plus the height difference. Take the minimum over those camps. With n = 30000 and k = 100 this is about three million steps.

## Writing The Solution

Read the input, call `leastEffort`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:hill-trail-jump-effort-run]]

The time complexity is O(n · k) and the extra space is O(n).

Common mistake: going to the camp with the closest height each day.

**When a cell can come from k places, try all k and keep the best.**
