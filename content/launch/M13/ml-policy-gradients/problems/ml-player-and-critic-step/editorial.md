## Problem

**Let a player and a coach learn together, one hop after the other, and give their final weights.**

```text
Input                   Output
1                       1
2 2 2 3 0 0.5 0.5 1.0   0.721926 -0.721926 -1.000000 1.000000
1 0                     1.750000 2.000000
0 1
1 -1
0 -1
1 0
0 4
0 0
0 0
0 0
0.30 0.60 0.30
```

Three hops with surprises 1, 4 and 2.5 give these weights. Only the second hop ended a game.

## Understand The Problem

- The coach's guess is the baseline: the player learns from what was better or worse than expected.
- After the end there is no next stone, so its guess counts as 0.
- The factor with gamma belongs to the player only and starts again at 1 in every game.

> **Note:** No game has to be finished before learning starts. That is the gain over waiting for the full sum of rewards; the price is that the coach's early guesses are wrong.

## Coming Up With The Solution

### Example 1: the second hop of a game

One feature, x = 1, scores 0 and 0, w = 2, alpha 0.4, beta 0.1, gamma 0.5. The hop is number 0, earns 3 and ends the game. The surprise is 3 + 0 - 2 = 1. The coach goes to 2.1. One hop was made before, so the player moves by 0.4 * 0.5 * 1 times (0.5, -0.5), that is (0.1, -0.1).

**Why this example?** It has an end and a fading factor in one hop.

### Brute force

Loop over every feature and every hop for each update. It is right, only slower: 20,000 hops with 48 weights are about a million slope updates.

### Optimal

Compute the chances from the scores minus their largest value. Find the hop from the running sum of chances. Read both guesses and the surprise from the old weights. The slope of log p for the scores is one-hot minus p; an outer product with x makes it a table. Then change `w` and `theta`, multiply the factor by gamma, and set it back to 1 when the game ends.

## Writing The Solution

Read the input, call `play_and_learn`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m * d * A) and the extra space is O(d * A).

Common mistake: Reading `X[-1]` after the end. Python gives the last stone without an error, and its guess is added to every final reward.

**One surprise teaches both: the coach to guess better, the player to choose better.**
