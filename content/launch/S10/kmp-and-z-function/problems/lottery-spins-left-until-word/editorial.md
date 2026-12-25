## Problem

**Given what is already on the board, find the expected number of further spins until the lucky word appears.**

```text
Input   Output
2       6
aba
ab
```

For `aba` the value is 2³ + 2¹ = 10. The board ends with `ab`, whose value is 2² = 4. The answer is 6.

## Understand The Problem

- Only the longest opening of `w` at the end of the board matters.
- A finished game needs 0 spins.
- The value is a whole number, taken modulo 1000000007.

> **Note:** Writing equations for each matched length is correct but cannot be solved for 100000 lengths. A fair-game view gives a formula.

## Coming Up With The Solution

### Example 1: betting on the word

Take `k = 2` and the word `aa`. At each spin a new player bets 1 rupee on `a`, then `a` again, doubling on success. When `aa` first appears, the player who started one spin earlier holds 4, and the last one holds 2. A fair game pays out what was paid in, so from an empty board 6 spins are expected. With `a` already on the board, the player holding 2 was there before, so only 6 - 2 = 4 more.

**Why this example?** The second winner exists only because `a` is a border of `aa`.

### Brute force

Solve linear equations over the matched lengths, which costs `O(m³)`.

### Optimal

When the game ends, the players still holding money are those whose start gives a border of `w`, or `w` itself. Each holds `k^L`. So from nothing the answer is `V(m)`, where `V(x) = k^x + V(pi[x])`. With a board of matched length `j`, the players already inside hold `V(j)`, which costs no new spin. The answer is `V(m) - V(j)`.

## Writing The Solution

Read the input, call `spinsLeft`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:lottery-spins-left-until-word-run]]

The time complexity is O(|w| + |h|) and the extra space is O(|w|).

Common mistake: using only the longest border, ignoring that the board may already contain `w`, or printing a negative remainder.

**The waiting time of a word is written in its borders.**
