## Problem

**Find how many draft guesses a round should make, for each kind of text and for all of it together.**

```text
Input                  Output
1                      2 1
2 3 0.2000 0.0500      1.466667 1.120000
1 1                    1 1.260000
0.8000 0.5000 0.5000
0.4000 0.5000 0.5000
```

Kind 1 gains 0.8, then 0.4, then 0.2 tokens per extra guess, while each guess costs 0.25 time. The third no longer pays, so `k = 2` with 2.2 / 1.5.

## Understand The Problem

- `A[m, j]` is a chance on condition: all guesses before were kept.
- `k = 0` is allowed and gives exactly 1.
- The shared `k` is judged by total time, not by the mean of speed-ups.

> **Note:** The chance to reach a guess never rises with its position. So a weak first guess spoils all the later ones, even if they are sure once it is kept.

## Coming Up With The Solution

### Example 1: a short round

Chances 0.9 and 0.5, cost 0.2 a guess. Reaching guess 1 has chance 0.9, guess 2 has 0.45. Tokens: 1, 1.9, 2.35. Times: 1, 1.2, 1.4. Speed-ups: 1, 1.583, 1.679. The best is `k = 2`.

**Why this example?** The second guess is kept only half the time and still pays, because it costs little.

### Brute force

For every `k`, go over each place where the first refusal may happen and average the tokens. That is quadratic in `K`: 200 million steps for `K = 20000` and one kind.

### Optimal

The number of kept guesses is a sum of yes-or-no events "guess i was reached and kept", so its mean is the sum of their chances. These are the running products of the row. A running sum plus 1 gives the tokens for all `k` in one pass. Divide by the times and take the first `k` close enough to the best. For shared traffic, add `share · T / E` over the kinds and divide the plain time by it.

## Writing The Solution

Read the input, call `best_guess_counts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(M * K) and the extra space is O(M * K).

Common mistake: Averaging the speed-ups. A kind that is twice as slow holds the server for twice as long per token, so it weighs more.

**Multiply to reach a guess, add to count tokens, and add times when traffic is mixed.**
