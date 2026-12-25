## Problem

**Choose timer or smart for each signal so that own costs and corridor bills are smallest together.**

```text
Input         Output
4 2           21
4 6 3 7
2 3 4 1
4 1 2 3 4
0 9 12 13 8
3 2 3 4
4 8 9 3
```

Four smart signals cost 10, and the bills fall to 8 and 3. That is 21, less than 24 for all timers.

## Understand The Problem

- A bill depends only on the count of smart signals.
- The growth from one count to the next never rises, so a price list bends only downward.
- A signal in many corridors still has one type.

> **Note:** The last slope can be negative. It then makes the smart type cheaper.

## Coming Up With The Solution

### Example 1: prices 0, 5, 7, 6

The growths are 5, 2 and -1, so the last slope is -1 and the bends are 3 at 1 and 3 at 2. Check k = 2: -1 · 2 + 3 · min(2, 1) + 3 · min(2, 2) = -2 + 3 + 6 = 7. Correct.

**Why this example?** The bill falls at the end, and the same formula still works.

### Brute force

All 2^100 choices cannot be tried.

### Optimal

Take one helper node. If it stands on the timer side, every smart signal pays w; on the smart side it pays `w · j` once. The cut picks the cheaper, `w · min(k, j)`. Now write each price list as `g_0`, plus the last slope for every smart signal, plus one capped line per bend. Add the last slopes to the smart costs, build the helpers, and run one minimum cut. If the smart cost becomes negative, subtract the smaller cost from both types first.

## Writing The Solution

Read the input, call `cheapestSetup`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:smart-signals-and-corridor-bil-run]]

The time complexity is one flow on n + Σz nodes and Σz² edges and the extra space is O(n + Σz²).

Common mistake: switching one signal at a time. A bill may fall only after many signals switch.

**A cost by count that bends only downward is a sum of capped lines, and each capped line is one node.**
