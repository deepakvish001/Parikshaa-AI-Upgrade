## Problem

**Allow each player at most `k` hints in any `window` seconds.**

```text
Input    Output
2 10 5   1
7 1      1
7 3      0
7 5      1
4 5      1
7 11
```

With 2 hints per 10 seconds, player 7 is served at seconds 1 and 3, refused at 5, and served again at 11. Player 4 is counted apart.

## Understand The Problem

- Only hints that were given count, not all taps.
- A hint of second `s` counts while `t - window < s`.
- Each player has a separate count.

> **Note:** The times never go down, so a hint that became old stays old.

## Coming Up With The Solution

### Example 1: one hint in 3 seconds

Player 6 taps at seconds 1, 2, 4 and 5 with k = 1 and window = 3. Second 1 gets 1. Second 2 gets 0. At second 4 the hint of second 1 is exactly 3 seconds old, so 1. Second 5 gets 0.

**Why this example?** It has a hint leaving exactly at the edge and two refusals.

### Brute force

Keep one list of all hints and count the player's recent ones at every tap. With 50000 taps this is more than a billion checks.

### Optimal

For the next decision only the recent hint times of that one player matter. Keep them in a queue per player, found through a map. Times arrive in order, so the oldest is always at the front. At a tap, pop old times, then check the queue's length. If it is less than k, push the current time and return 1, else return 0. Every time is pushed once and popped at most once.

## Writing The Solution

Make one `HintLimit`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

[[visual:quiz-hint-button-limit-run]]

The time complexity is O(1) amortised per tap and the extra space is O(q).

Common mistake: storing the time of a refused tap. A player who keeps tapping would then stay blocked for ever.

**A rate limit is a queue of accepted times for each user.**
