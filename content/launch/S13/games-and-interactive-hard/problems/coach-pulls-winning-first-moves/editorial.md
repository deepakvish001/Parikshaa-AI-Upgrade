## Problem

**Count the first moves that win when a move pulls 3 or 4 neighbouring coaches out of one train.**

```text
Input   Output
3       3
5 7 4
```

The trains 5, 7 and 4 have Grundy numbers 1, 2 and 1, with xor 2. A winning move must leave xor 0, so the train of 7 must become two parts with xor 0. That happens for 2 + 2, 1 + 2 and 2 + 1.

## Understand The Problem

- One train can turn into two, and they are independent games.
- Coaches have fixed places, so `1 + 2` and `2 + 1` are two moves.
- The count can pass 32 bits.

> **Note:** `n_i` goes up to 10^12, so no table over all lengths is possible.

## Coming Up With The Solution

### Example 1: one train of 8

The first child must leave two parts with equal numbers. Pulling 3 leaves 5 coaches: 0+5, 1+4, 2+3 and their mirrors all have xor 1. Pulling 4 leaves 4 coaches: 0+4 and 1+3 have xor 1, but 2+2 has xor 0. So there is 1 winning move.

**Why this example?** It shows that only the xor of the two parts matters.

### Brute force

Compute the Grundy number of every length from all its splits, then try all places. This is quadratic in the longest train, hopeless for 10^12.

### Optimal

Print the first few hundred Grundy numbers. From length 213 on they repeat with period 36. This is a proof, not a guess: if the repeat holds from S up to 2S + P + 4, any longer train has a part that is long enough to shorten by P, so it holds forever. For a train of n and a cut L, let m = n − L. We need the number of a with g(a) xor g(m − a) equal to the xor of the other trains. Check the 213 smallest a directly and double, because the right end is a mirror. In the middle both numbers depend only on a modulo 36, so each of 36 remainders is tested once and multiplied by how often it occurs.

## Writing The Solution

Read the input, call `winningPulls`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:coach-pulls-winning-first-move-run]]

The time complexity is O(T^2 + k · (S + P)), T = 500, S = 213, P = 36 and the extra space is O(T).

Common mistake: trusting the pattern too early. Around length 120 nearly everything repeats already, but exceptions come up to 212.

**Find the period with a program, prove it with a bound, then count by remainder.**
