## Problem

**Find the smallest daily walking limit that finishes the route in at most `d` days, with one free stretch each day.**

```text
Input         Output
6 2           11
6 7 5 6 8 5
```

With two days the best cut is after the third stretch. Both days then walk 11 minutes, and any other cut makes one day walk more.

## Understand The Problem

- The free stretch of a day is always best chosen as its longest one.
- So a day costs its sum minus its maximum.
- `T` can be 0, and it can be much larger than one stretch.

> **Note:** Fewer than `d` days are allowed, and it never hurts to use more.

## Coming Up With The Solution

### Example 1: two long stretches side by side

Take times 2, 9, 9, 2 and two days. One day holding everything walks 22 - 9 = 13. Cutting between the two nines gives `2 9` and `9 2`, each walking only 2. So the answer is 2, far below 9.

**Why this example?** The answer is much smaller than the longest stretch, so no search may start there.

### Brute force

Try every way of cutting the route with a table over prefixes and days. It needs about `d · n^2` steps, far too many for 100000 stretches.

### Optimal

Fix `T`. Adding a stretch to a day raises its sum by `x` and its maximum by at most `x`, so the cost never goes down. Hence each day should take as many stretches as it can: that uses the fewest days. Count them in one pass. If they are at most `d`, `T` works, and every larger `T` works too. Binary search `T` between 0 and the sum of all times.

## Writing The Solution

Read the input, call `minLimit`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:one-elephant-ride-each-day-run]]

The time complexity is O(n log S), S is the sum of all times and the extra space is O(1) besides the input.

Common mistake: riding the longest stretches of the whole route first, or starting the search at the longest stretch.

**When a part's cost only grows with the part, search on the answer and fill greedily.**
