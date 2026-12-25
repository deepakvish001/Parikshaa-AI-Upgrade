## Problem

**Count the placed and the misplaced digits of a guess.**

```text
Input   Output
3052    2 2
5032
```

Positions with 0 and 2 agree. What is left is 3, 5 in the secret and 5, 3 in the guess, which pair up both ways.

## Understand The Problem

- A placed digit needs the same digit at the same position.
- Misplaced digits are pairs among the positions that did not match.
- Every digit of the secret and of the guess is used at most once.

> **Note:** With repeated digits, the answer for one digit is the smaller of its two leftover counts.

## Coming Up With The Solution

### Example 1: repeats on both sides

Secret 2234, guess 3222. Position 2 is placed. Left over: secret 2, 3, 4 and guess 3, 2, 2. Digit 2 pairs once, digit 3 once, digit 4 never. So the score is 1 and 2.

**Why this example?** The guess has two free 2s but the secret only one, so only one of them counts.

### Brute force

For each unmatched guess digit, scan the secret for a free equal digit. With 100000 digits that is about 10^10 steps.

### Optimal

Positions do not matter for misplaced digits, only counts. Keep `balance[d]`: a leftover secret digit adds 1, a leftover guess digit takes away 1. When a secret digit finds the balance negative, an earlier guess digit was waiting, so count a pair. Do the same for a guess digit with a positive balance. Each pair is counted once, in one pass.

## Writing The Solution

Read the input, call `scoreGuess`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-hostel-locker-code-sco-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: pairing a guess digit with a secret digit that is needed for a placed match further on.

**Settle exact matches first, then only counts matter.**
