## Problem

**Find the least total time that brings n laddoos down to 1.**

```text
Input       Output
10 2 3 10   10
```

From 10 with minutes 2, 3 and 10, the best path is 10, 5, 4, 2, 1 for 10 minutes. The shorter path 10, 9, 3, 1 uses the slow temple move twice and takes 22.

## Understand The Problem

- Halving is allowed only for an even count.
- The third move is allowed only when the count divides by 3.
- With n = 1 the answer is 0.

> **Note:** Fewest moves and least time are not the same thing here. A table tries all moves and keeps the cheapest.

## Coming Up With The Solution

### Example 1: seven laddoos with minutes 3, 4 and 5

The times for 1 to 6 are 0, 3, 5, 7, 10 and 8. Six is cheapest through the temple move: 3 for two laddoos plus 5. For 7 the only move is to eat one, so it is 8 + 3 = 11.

**Why this example?** A larger count can be cheaper than a smaller one: 6 costs less than 5, so the table cannot be guessed.

### Brute force

Try all moves from every count without saving anything. The same counts are solved again and again, and the time explodes long before a million.

### Optimal

Every move goes to a smaller count. So fill `cost[x]` for x from 2 to n. Look at x - 1 with a minutes, and at x/2 with b and x/3 with c when they are allowed. Keep the smallest sum. Each count costs at most three looks.

## Writing The Solution

Read the input, call `leastMinutes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:laddoo-tray-least-minutes-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: always taking the biggest cut without comparing the minutes.

**When a greedy choice can fail, keep the best answer for every smaller number.**
