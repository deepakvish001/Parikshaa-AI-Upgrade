## Problem

**Find the largest score and count the players who have it.**

```text
Input          Output
6              9 3
4 9 -2 9 7 9
```

The scores are 4, 9, -2, 9, 7 and 9. The largest is 9 and it appears three times.

## Understand The Problem

- `n` is the number of players.
- A score may be negative.
- The second output number is at least 1.

> **Note:** The best score must start from a real score, not from zero.

## Coming Up With The Solution

### Example 1: a small round

Take the scores 3, 5, 5, 2, 8. Start with best 3 and count 1. 5 is bigger, so best 5 and count 1. Another 5 makes count 2. 2 changes nothing. 8 is bigger, so best 8 and count 1. The answer is `8 1`.

**Why this example?** The top changes after a tie, so the old count must be thrown away.

### Brute force

Keep every score in a list, look for the largest, then count it. It is correct but stores numbers that are needed only once.

### Optimal

Read the first score as the best with a count of 1. For each next score, compare it with the best. If it is bigger, it becomes the best and the count restarts at 1. If it is equal, add one to the count. If it is smaller, ignore it. One pass is enough.

## Writing The Solution

Read the input, call `topScore`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:game-top-score-how-often-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: starting the best at 0, which gives a wrong answer when every score is negative. Forgetting to restart the count is the other one.

**A new leader restarts the count.**
