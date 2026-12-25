## Problem

**Choose the open nights so that every block of w nights has between lo and hi of them, and the total is as large as possible.**

```text
Input       Output
5 3 1 2     26
9 8 6 4 5
```

The first three values are all positive, but hi is 2, so one of those nights must stay closed. Closing the smallest, night 3, gives 26.

## Understand The Problem

- A night is either open or closed, and only open nights add their value.
- The rule is about every block of `w` nights, and the blocks overlap.
- Values can be negative, but `lo` can force a losing night.

> **Note:** Cutting the nights into separate blocks is not enough, because a block can start at any night.

## Coming Up With The Solution

### Example 1: a small window

Take w = 2 with at most 1 open night in each block and values 3, 5, 3. Opening the middle night gives 5. Opening the two outer nights gives 6, which is better. The biggest single night was the wrong start.

**Why this example?** It shows that taking the largest value first can block two good neighbours.

### Brute force

Try all open and closed plans, check every block, keep the best total. With 1000 nights there are 2^1000 plans.

### Optimal

When night i is decided, the only blocks still unfinished involve the last `w - 1` nights. Store, for every pattern of those nights, the best total so far. To add a night, append bit 0 or 1. This gives exactly `w` bits, one full block. If there have been at least `w` nights, count its ones and keep it only if the count is from `lo` to `hi`. Then drop the oldest bit. There are at most 512 patterns and 1000 nights.

## Writing The Solution

Read the input, call `bestProfit`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:night-canteen-open-nights-wind-run]]

The time complexity is O(n · 2^w) and the extra space is O(2^w).

Common mistake: checking the lower limit before a full block exists, or forgetting it completely.

**When a rule looks only at a tiny window, the window itself is the state.**
