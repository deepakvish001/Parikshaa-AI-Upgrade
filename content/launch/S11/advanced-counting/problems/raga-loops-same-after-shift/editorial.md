## Problem

**Count loops of n notes over k pitches, where turning and raising all notes change nothing.**

```text
Input   Output
2 3     2
```

For n = 2 and k = 3, ring length 1 gives 9 and ring length 2 gives 3. The sum 12 divided by 6 is 2.

## Understand The Problem

- Turning and raising may be mixed, so a move is a pair of them.
- Raising works modulo `k`.
- Reversing a loop is not allowed, so mirror loops can differ.

> **Note:** With one pitch there is only one loop.

## Coming Up With The Solution

### Example 1: four notes, two pitches

Take n = 6 and k = 2. The ring lengths are 1, 2, 3 and 6. Their terms are 64, 16, 8 and 8: each is totient times gcd times 2 to the number of rings. The sum is 96, and 96 divided by 12 is 8.

**Why this example?** Odd ring lengths allow only one raise, even ones allow two.

### Brute force

List all k^n loops and merge equal ones. With n and k near a billion this cannot even be started.

### Optimal

The number of different sounds is the average, over all n·k moves, of the loops that a move leaves unchanged. Turn by r and raise by s. The places form g = gcd(r, n) rings of length L = n/g. Choose one note per ring freely. Going round a ring adds L·s, which must be 0 modulo k. That holds for gcd(L, k) values of s, and then k^g loops stay the same. There are φ(L) turns with ring length L. So add φ(L)·gcd(L, k)·k^(n/L) over the divisors L of n, and divide by n·k using an inverse.

## Writing The Solution

Read the input, call `countLoops`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:raga-loops-same-after-shift-run]]

The time complexity is O(√n · (√n + log n)) and the extra space is O(number of divisors of n).

Common mistake: counting loops under turning first and then dividing by k. Some loops look the same after a raise, so the groups do not all have size k.

**With two kinds of moves, a move is a pair, and each pair must be checked for what it leaves unchanged.**
