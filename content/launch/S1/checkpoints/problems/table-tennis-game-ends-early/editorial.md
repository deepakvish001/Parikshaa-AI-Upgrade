## Problem

**Play the rallies in order and stop when a player wins, then print the score.**

```text
Input       Output
4           4 2
AABABAABB
```

Here `k` is 4. After the letters A, A, B, A, B, A the score is 4 and 2. A has at least 4 points and leads by 2, so the game ends there and the last three letters are ignored.

## Understand The Problem

- `k` is the smallest number of points that can win.
- Each letter is one point.
- Letters after the end of the game do not change the score.

> **Note:** Both conditions must hold together: enough points and a lead of 2.

## Coming Up With The Solution

### Example 1: a tight finish

Take `k = 3` and the letters A, B, A, B, B, B. The scores go 1 0, 1 1, 2 1, 2 2, 2 3, and 2 4. At 2 3, B has 3 points but leads by only 1, so play goes on. At 2 4 the game ends. The answer is `2 4`.

**Why this example?** The leader has enough points before the lead is big enough.

### Brute force

For every beginning of the word, count the letters again and test the rule. The first beginning that passes gives the score. It is correct but recounts the same letters.

### Optimal

Keep two counters. For each letter, add one to the right counter. Right after that, check whether the larger score is at least `k` and the difference is at least 2. If yes, `break` out of the loop. Print the two counters after the loop.

## Writing The Solution

Read the input, call `finalScore`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:table-tennis-game-ends-early-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: forgetting the lead of 2, or counting all the letters after the game is already over.

**Check after every step and stop at once.**
