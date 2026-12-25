## Problem

**Put exactly K belts in tunnels, within the sockets, for the most tonnes.**

```text
Input           Output
7 3             24
1 2 2 1 1 1 1
1 2 2 3 3 1
9 8 5 7 6 4
```

Tunnels 2, 3 and 5 are the three heaviest, and the sockets allow them together: 24.

## Understand The Problem

- A chamber with no socket can touch no belt.
- All K belts must be used, even when fewer would carry more.

> **Note:** F(k) is the best with exactly k belts. This is a flow problem between even and odd depths, so F(k + 1) - F(k) never grows.

## Coming Up With The Solution

### Example 1: a belt that costs

Take a line of tunnels with 1, 100, 1 and one socket in each chamber. F(1) = 100 and F(2) = 2. The second belt has a gain of -98, although every w is positive.

**Why this example?** The right price can be negative.

### Brute force

A table over the number of belts needs about n² steps, 3.6 · 10^9 here.

### Optimal

Charge x for every belt and choose any number. In each chamber, a child gives the gain `w - x` plus what it loses when one of its sockets is taken. Take the largest positive gains, at most b of them, or b - 1 if the tunnel up is used. Among equal totals prefer more belts. Binary search the largest x that gives at least K belts; the answer is the total plus x · K. If even the lowest price gives fewer than K, print -1.

## Writing The Solution

Read the input, call `mostCoal`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:exactly-k-coal-belts-run]]

The time complexity is O(n log n log(n · w)) and the extra space is O(n).

Common mistake: searching x only down to -10^4. One gain can be as low as minus the sum of all w.

**When gains only fall, a price replaces the count.**
