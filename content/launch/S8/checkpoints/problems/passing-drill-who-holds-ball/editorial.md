## Problem

**Find the holder after k passes and how many different players held the ball.**

```text
Input     Output
4 1 9     4 4
2 3 4 2
```

The ball goes 1, 2, 3, 4 and returns to 2. So players 2, 3 and 4 repeat in a round of length 3. The ninth pass leaves it with player 4, and four players held it.

## Understand The Problem

- `to[i]` is fixed: the same player always gets the pass from `i`.
- `k` can be 0, and it can be far larger than `n`.
- A player is counted once, however often the ball returns.

> **Note:** The starting player may never get the ball again, because the round can begin later.

## Coming Up With The Solution

### Example 1: a short lead-in and a round

Take `to = [2, 3, 2]` and start at 1. The holders are 1, 2, 3, 2, 3 and so on. The round is 2, 3 and begins at position 1. For `k = 6` the position is 1 + (6 - 1) mod 2 = 2, so player 3 holds it. Three players held it.

**Why this example?** Player 1 is outside the round, so taking `k` modulo the number of holders gives a wrong player.

### Brute force

Making the passes one by one never finishes when `k` is 10^18. A doubling table (1, 2, 4, 8 passes) does finish, but it rebuilds `n` entries about 60 times.

### Optimal

Follow the passes and store each new holder, with the pass at which he got it. At most `n` new holders are possible, so a repeat comes within `n + 1` steps. If `k` is smaller than the number stored, read the answer directly, and `k + 1` players held the ball. Otherwise the repeated player marks where the round starts. Subtract that start from `k`, take the remainder by the round length, and add the start back.

## Writing The Solution

Read the input, call `afterPasses`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:passing-drill-who-holds-ball-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: using `k` modulo the number of holders, which ignores the passes before the round.

**When each step has one fixed next place, the path ends in a cycle.**
