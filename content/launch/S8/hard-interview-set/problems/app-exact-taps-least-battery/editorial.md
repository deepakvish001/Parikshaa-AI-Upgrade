## Problem

**Find the least battery for exactly k taps from screen 1 to screen v.**

```text
Input    Output
3 3 10   33
1 2 5
2 1 1
2 3 4
```

The only way to screen 3 is through screen 2. The ten taps are four round trips between 1 and 2 and then two taps to 3: 24 + 9 = 33.

## Understand The Problem

- A button works in one direction only.
- Exactly `k` taps: stopping early is not allowed.
- The total can reach 10^15, so it needs 64 bits.

> **Note:** There are only 40 screens, but k is a billion. The work must grow with log k.

## Coming Up With The Solution

### Example 1: a two-screen loop with an exit

Take buttons 1 to 2 (cost 2), 2 to 1 (cost 3), 2 to 3 (cost 1) and k = 4. The table for 1 tap holds the buttons. Squaring it gives 2 taps: 1 to 1 costs 5 and 1 to 3 costs 3. Squaring again gives 4 taps: 1 to 3 is the 2-tap 1 to 1 (5) plus the 2-tap 1 to 3 (3), which is 8.

**Why this example?** It shows how two halves are glued at a middle screen.

### Brute force

Keep the cheapest cost to each screen and update it once for every tap. This is k times e work, far too slow for a billion taps.

### Optimal

Let T be the table where T[i][j] is the cheapest way from i to j with m taps. A way with 2m taps passes some middle screen after m taps, so the new value is the minimum over middle screens of T[i][mid] + T[mid][j]. Start from the buttons and square again and again. Whenever a bit of k is 1, join that table to the costs from screen 1. Only one row is needed for that.

## Writing The Solution

Read the input, call `cheapestTaps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:app-exact-taps-least-battery-run]]

The time complexity is O(v^3 · log k) and the extra space is O(v^2).

Common mistake: putting 0 on the diagonal. That lets the robot wait for free and solves "at most k" instead.

**Exactly K steps with huge K means powering a table.**
