## Problem

**Count pairs of bookings that are at most w minutes apart and whose fares add up to a multiple of m.**

```text
Input       Output
5 10 5      2
8 1 3 9 6
6 7 3 7 4
```

After sorting by minute, fare 3 finds fare 7, and fare 6 finds fare 4. The last fare 7 is 6 minutes after the fare 3, outside the window.

## Understand The Problem

- The order of the input does not matter, only the minutes do.
- The fare condition depends only on each fare modulo `m`.
- The answer can reach about 20 billion, more than a 32-bit integer holds.

> **Note:** A booking exactly `w` minutes older is still a partner.

## Coming Up With The Solution

### Example 1: a short day with one late booking

Take m = 6, w = 3 and bookings (1, 2), (2, 4), (4, 10), (9, 2). The first adds nothing. The fare 4 looks for remainder 2 and finds one. The fare 10 looks for remainder 2 too and finds the booking at minute 1, which is 3 minutes away. The last one finds the window empty. The answer is 2.

**Why this example?** It shows the window moving, and two bookings finding the same partner.

### Brute force

Check all pairs of bookings, or after sorting scan every earlier booking in the window. With 200000 bookings that is about 20 billion checks, which is far too slow.

### Optimal

Sort by minute. Walk through the bookings, and keep a pointer to the oldest booking still within w minutes. An array counts the remainders of the bookings in the window. For a new fare with remainder r, the partners have remainder (m − r) mod m, so add that count, then insert r. Each booking enters and leaves the window once.

## Writing The Solution

Read the input, call `countPairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fare-pairs-within-waiting-wind-run]]

The time complexity is O(n log n + m) and the extra space is O(n + m).

Common mistake: forgetting the final modulo, which makes the needed remainder equal to m when r is 0.

**Sort for the window, count remainders for the sum, and keep the total in 64 bits.**
