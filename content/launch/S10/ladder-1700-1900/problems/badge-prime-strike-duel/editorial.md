## Problem

**Count the winning first moves of the game on the numbers from `l` to `r`.**

```text
Input    Output
3 3      1
12 9 5   0
1 1      1
1 3
2 3
```

The number 12 alone holds two piles, of sizes 2 and 1. Their XOR is 3, and only the pile of size 2 can be lowered to fix it.

## Understand The Problem

- A move touches one prime of one number; all other exponents stay.
- Only the exponent matters, not which prime it is.
- A number 1 holds no pile at all.

> **Note:** The game is a disguise of Nim. Once you see the piles, the rest is counting.

## Coming Up With The Solution

### Example 1: two numbers, three piles

Take the numbers 8 and 36. The piles are 3 from the 2 in 8, then 2 and 2 from 36. Their XOR is 3. The top bit of 3 has value 2. All of 3, 2 and 2 contain it, so there are 3 winning moves: cut the 3 to 0, or cut one of the 2s to 1.

**Why this example?** It shows that one pile can win even when its size equals the XOR, and that each good pile gives exactly one move.

### Brute force

Search every game position. The number of positions is the product of all exponents plus one, which explodes after a few dozen primes.

### Optimal

A pile of size `e` can only move to `e XOR X`, and that is smaller than `e` exactly when `e` has the top bit of `X`. So a query needs `X` and one count. Factor each number with a smallest prime factor sieve. Keep a prefix XOR, and five prefix counts, since exponents stay below 20. Each query is then two subtractions.

## Writing The Solution

Read the input, call `winningMoves`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:badge-prime-strike-duel-run]]

The time complexity is O((V + n) log V + q), V = 10^6 and the extra space is O(V + n).

Common mistake: Treating the whole badge number as one pile of all its prime factors.

**Find the independent parts first, then ask what one move can do.**
