## Problem

**From the minutes of two trains, find how often each is late, how often both are, and how far that is from the product.**

```text
Input                 Output
1                     0.500000 0.500000 0.375000 0.125000
8 10
12 0 9 30 5 8 45 11
20 15 0 11 2 9 3 40
```

Each train is late on 4 of 8 days and both on 3 of 8, so the gap is 0.375 - 0.25 = 0.125.

## Understand The Problem

- Late means more than `limit`; the limit itself is on time.
- "Both" means on the same day, not just some day each.
- The gap keeps its sign, because above 0 and below 0 mean opposite things.

> **Note:** Real notes almost never give a gap of exactly 0, even for independent trains. A small gap over few days proves nothing.

## Coming Up With The Solution

### Example 1: ten days with a limit of 5 minutes

The first train is late on 5 of 10 days and the second on 4 of 10. If they were independent, both would be late on 0.5 * 0.4 = 0.2 of the days, which is 2 days. The notes show 4 such days, so the gap is 0.4 - 0.2 = 0.2.

**Why this example?** Every late day of the second train is also a late day of the first, a clear sign that something links them, like one flooded track.

### Brute force

Walk over the days with three counters: first late, second late, both late. Then divide by `n`. The cost is one pass.

### Optimal

In NumPy, `first > limit` is an array of True and False, and its mean is the share of True. The `&` of the two arrays is True on days when both are late, so its mean is the third chance. One product and one subtraction finish the work.

## Writing The Solution

Read the input, call `late_together`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Finding the third chance as the product of the first two. That assumes the very thing you want to check, and the gap is always 0.

**Independence is a claim to test: compare what you saw with the product.**
