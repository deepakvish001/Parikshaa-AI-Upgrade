## Problem

**Find a winning first move in a game where a box is divided by a power of one of its primes.**

```text
Input   Output
2       1 3
12 2
```

The box with 12 gives heaps of 2 and 1, the box with 2 gives a heap of 1. The XOR is 2, so only the heap of size 2 can be fixed, by dividing 12 by 4.

## Understand The Problem

- `a[i]` is a product of prime powers.
- One move lowers the exponent of exactly one prime in exactly one box.
- The game ends when every box holds 1 medal.

> **Note:** A move never touches the other primes, so they are separate piles even inside one box.

## Coming Up With The Solution

### Example 1: two boxes, three heaps

Take boxes 9 and 10. They give heaps 2 (from 3), 1 (from 2) and 1 (from 5). The XOR is 2. Only the heap of size 2 can go down to 0, so box 1 goes from 9 to 1.

**Why this example?** It shows that one box can give two heaps and that the XOR says which heap to change.

### Brute force

Search all positions of the game. The number of positions is the product over all heaps, which is hopeless for 10^5 boxes.

### Optimal

Each prime power is a Nim heap of size `e`. The first player wins exactly when the XOR `s` of all exponents is not 0. A heap can be lowered to `e XOR s` only if that is smaller than `e`; the move divides by `q^(e - (e XOR s))`. Factor every number with a smallest-prime sieve. Go box by box, and inside the first box with a winning heap keep the move that leaves the fewest medals.

## Writing The Solution

Read the input, call `winningMove`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:captains-share-out-the-medal-b-run]]

The time complexity is O(M + n log M), M is the largest number of medals and the extra space is O(M).

Common mistake: making one heap for each box from its total number of prime factors.

**When a move changes one independent part, each part is its own heap.**
