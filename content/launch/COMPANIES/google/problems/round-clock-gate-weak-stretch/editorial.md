## Problem

**Find the longest run of minutes on a round clock with fewer than k guards.**

```text
Input    Output
20 1 3   9 5
2 6
5 9
14 3
```

The shifts together cover 14 to 19, 0 to 2 and 2 to 8. So minutes 9 to 13 form the only weak stretch, 5 minutes long.

## Understand The Problem

- A shift covers minute `s` but not minute `e`.
- `e < s` means the shift passes midnight, and `e == s` means the whole day.
- The weak stretch may also pass midnight.

> **Note:** The day can have a billion minutes, but the count of guards changes at only about 80000 places.

## Coming Up With The Solution

### Example 1: a weak stretch over midnight

Take `m = 24`, `k = 1` and one shift from 5 to 20. Minutes 0 to 4 are weak, and minutes 20 to 23 are weak. On a round clock they touch, so it is one stretch that starts at 20 and has 9 minutes.

**Why this example?** A straight-line sweep would report only 5 minutes from minute 0. This is the case that is missed most often.

### Brute force

Check every minute against every shift. With a billion minutes and 40000 shifts this is far too slow.

### Optimal

Cut each shift with `e <= s` into two pieces, from `s` to `m` and from 0 to `e`. Every piece gives `+1` at its start and `-1` at its end. Sort these events. Between two neighbouring positions the count is fixed, so the whole gap is weak or not. Join weak gaps that touch. If the first weak piece starts at 0 and the last one ends at `m`, and they are different pieces, they are one stretch.

## Writing The Solution

Read the input, call `weakStretch`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:round-clock-gate-weak-stretch-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: treating `e == s` as an empty shift, or forgetting to join the two pieces at midnight.

**On a round clock, sweep a straight day and then repair the seam.**
