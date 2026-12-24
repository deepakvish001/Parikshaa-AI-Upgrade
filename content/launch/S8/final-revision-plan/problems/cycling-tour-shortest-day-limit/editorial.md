## Problem

**Find the smallest daily limit that completes the tour within d days.**

```text
Input      Output
4 2 4      18
8 6 10 4
```

With limit 18 the riders cover 8 and 6 on day 1, then the 4 km loop, 10 and 4 on day 2. With limit 17 the last stretch spills into day 3.

## Understand The Problem

- The order of stretches is fixed.
- The loop counts on every day except the first.
- Fewer than `d` days is fine.

> **Note:** Using more days is not always useful, because every new day costs `w` km.

## Coming Up With The Solution

### Example 1: a tour with a long middle stretch

Take stretches 3, 7, 2, two days and w = 2. With limit 9, day 1 rides 3, day 2 rides 2 + 7 = 9, and the last stretch needs day 3. With limit 10, day 1 rides 3 + 7 and day 2 rides 2 + 2 = 4. So 10 works.

**Why this example?** It shows the loop eating into a later day, and the answer moving up.

### Brute force

Try every set of cut points between stretches. That is 2 to the power n − 1 sets, hopeless beyond a few dozen stretches.

### Optimal

A larger limit never hurts, so the limits that work form one block at the top. For a fixed limit, ride each day as far as it allows: stopping early never helps, since the next day costs the same loop. Count the days, and reject the limit if the loop plus one stretch already exceeds it. Binary search between the longest stretch and the total length.

## Writing The Solution

Read the input, call `smallestLimit`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cycling-tour-shortest-day-limi-run]]

The time complexity is O(n log S), S = sum of all stretches and the extra space is O(1).

Common mistake: adding the loop to the first day, or keeping the total in a 32-bit number.

**When you can check a guess quickly and larger guesses stay valid, search on the answer.**
