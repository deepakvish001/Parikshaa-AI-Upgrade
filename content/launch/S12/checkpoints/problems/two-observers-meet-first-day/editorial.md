## Problem

**For each pair of starting offices, find the first day on which both observers are at the same office.**

```text
Input             Output
8 3               3
2 3 4 5 3 7 8 4   2
1 6               0
2 7
6 6
```

From offices 1 and 6 the observers reach office 4 together on day 3. From 2 and 7 they do so on day 2, and from 6 and 6 they are together on day 0.

## Understand The Problem

- `nxt[i]` is the one order at office `i`, and it never changes.
- The two must be at the same office on the same day.
- The answer is never more than `n`.

> **Note:** Every walk ends in a loop. Two observers in one loop at different places keep that gap forever.

## Coming Up With The Solution

### Example 1: two short roads into a loop

Offices 1 to 5 have orders 3, 3, 4, 5, 4. Start at 1 and 2. On day 1 both are at office 3, so the answer is 1. Start at 1 and 3 instead: the offices are (3,4), (4,5), (5,4), and they never match.

**Why this example?** It shows one meeting before the loop and one pair that only chase each other.

### Brute force

Walk both observers day by day, up to n days for each question. That is over a billion steps for the largest input.

### Optimal

If the observers share an office on day d, they share it on every later day. So the days split into "apart" and then "together". Make tables that jump 2^j days. From the largest j down, jump both when they would still be apart. After that, one more move must join them. If it does not, they never meet. The answer is the number of days jumped plus 1.

## Writing The Solution

Read the input, call `firstMeeting`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-observers-meet-first-day-run]]

The time complexity is O((n + q) log n) and the extra space is O(n log n).

Common mistake: saying they meet because their roads cross, when they reach that office on different days.

**When a property stays true once true, search for its first day with doubling jumps.**
