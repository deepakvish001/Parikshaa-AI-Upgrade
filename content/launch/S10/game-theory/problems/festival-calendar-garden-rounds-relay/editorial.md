## Problem

**For each range of days, find if Meera wins.**

```text
Input     Output
4 3 4 3   100
1 2
2 3
1 4
2 3 1 2
1 1
2 2
1 3
```

Days 1, 2 and 3 are flip, keep and always win. So days 1 to 3 give Meera a loss.

## Understand The Problem

- A stuck player is not out at once: the next day begins.
- The same player moves after a jump.
- Only the last day of the range can end the game.

> **Note:** Winning a single day means nothing by itself.

## Coming Up With The Solution

### Example 1: one path

Take beds 1 and 2 with one path, and three days that all start at bed 1. Each day is one move. Three moves in total, so Meera makes the last one and wins.

**Why this example?** With one path every day flips the result, which is the simplest non-trivial case.

### Brute force

For every question, solve the garden again for each day from r back to l. That is q times d times the size of the garden, far too slow.

### Optimal

Work backwards. All that day i needs from the later days is one bit: does the player to move win them. A stuck bed takes that bit as its value. So compute each bed for both bit values at once, as a 2-bit code: a stuck bed keeps the bit, any other bed wins if some next bed loses. Each day is then constant win, constant lose, keep or flip. In a range, find the first constant day from l. Start with its value, or with lose if there is none, and flip it once for every flip day before it.

## Writing The Solution

Read the input, call `relayWinners`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:festival-calendar-garden-round-run]]

The time complexity is O(n + m + d + q) and the extra space is O(n + m + d).

Common mistake: adding Grundy values of the days. The boards are not played side by side, so their values do not add.

**When boards are played in order, each one is a function of one bit, and functions compose.**
