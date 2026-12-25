## Problem

**Find the smallest row reachable by swapping friendly neighbours.**

```text
Input       Output
5 3 2       1 1 3 2 3
3 2 1 3 1
2 1
1 3
```

Kind 1 passes everything, so both of its baskets lead. The others are 3, 2, 3 and must stay in that order.

## Understand The Problem

- Two baskets that are not friendly never change their order.
- Friendship is not passed on: 1 with 2 and 2 with 3 says nothing about 1 with 3.
- Pairs work both ways.

> **Note:** A basket may have to move towards a worse place first to let a smaller one through.

## Coming Up With The Solution

### Example 1: a swap that looks bad first

The row is 3 1 2, and kind 2 is friendly with 1 and with 3. Kinds 1 and 3 are not friendly. No swap moves a smaller kind forward at the start: 3 and 1 cannot swap, and 1 2 is already in order. Still, swapping 1 and 2 gives 3 2 1, and then 3 and 2 give 2 3 1, which is smaller than 3 1 2.

**Why this example?** A method that only makes improving swaps stops at the very first row.

### Brute force

Explore every row reachable by swaps. The number of such rows grows like a factorial.

### Optimal

Unfriendly pairs keep their order, and every order that keeps them can be reached by swaps. So a basket can be next if no remaining basket before it is unfriendly with it. Only the first remaining basket of each kind can qualify. Keep the positions of each kind in a queue. At each step check the kinds from 1 to m: kind x is open if the head of every unfriendly kind is behind the head of x. Take the smallest open kind. One is always open: the leftmost basket.

## Writing The Solution

Read the input, call `bestLine`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:friendly-baskets-swap-row-run]]

The time complexity is O(n · m²) and the extra space is O(n).

Common mistake: bubbling a smaller basket forward only while that looks good. It misses rows that need a detour.

**Ask which pairs keep their order, then pick the smallest element that is free.**
