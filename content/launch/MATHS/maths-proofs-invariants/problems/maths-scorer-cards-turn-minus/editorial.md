## Problem

**Find how many picks the scorer makes and what the row looks like when he stops.**

```text
Input         Output
5             10
2 -5 4 -3 6   1 1 0 1 1
```

The running totals are 2, -3, 1, -2 and 4. The last total never moves. The first four end as their sizes in sorted order, 1, 2, 2, 3, and reaching that takes 10 picks.

## Understand The Problem

- A pick is allowed only on a negative card among the first `n - 1`.
- The answer is the same for every order of picks.
- The number of picks can be close to `10^10`, so it needs 64 bits.

> **Note:** The word "total" below means the sum of the cards from card 1 up to a place.

## Coming Up With The Solution

### Example 1: three cards

Take -2, -1, 5. The totals are -2, -3, 2. Picking card 1 gives 2, -5, 5, with totals 2, -3, 2. Picking card 2 gives -3, 5, 0. Picking card 1 again gives 3, -1, 0. Picking card 2 gives 2, 1, -1. That is 4 picks.

**Why this example?** It uses both kinds of pick, so you can see a swap of totals and a change of sign.

### Brute force

Follow the rule pick by pick. Each search and update takes up to `n` steps, and there can be about five billion picks or more.

### Optimal

A pick of a middle card swaps the two totals around it, and only when the left one is bigger. A pick of card 1 turns the first total from negative to positive. So call a pair `i < j` bad once if `Pi > Pj`, and once more if `Pi + Pj < 0`. A negative total is also bad once. Each pick removes exactly one bad thing, whichever card you choose. When nothing is bad, the totals are non-negative and sorted. So the number of bad things is the number of picks. Count it with a Fenwick tree in one pass, sort the sizes, and take differences.

## Writing The Solution

Read the input, call `settleCards`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-scorer-cards-turn-minus-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: dropping the special rule of card 1 and only counting wrong-order pairs.

**When a move looks messy, find the quantity in which it is a tiny change.**
